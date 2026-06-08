export interface UserProgress {
  nickname: string;
  role: 'santri' | 'guru';
  iqra: { jilid: number; halaman: number; selesai: string[] };
  hijaiyahScore: number;
  doaHafal: number[];
  lastActive: string;
  poin: number;
  streak: number;
}

const STORAGE_KEY = 'tpq_all_users';

export const getAllUsers = (): Record<string, UserProgress> => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (e) {
    return {};
  }
};

export const saveAllUsers = (users: Record<string, UserProgress>) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
};

export const getUserProgress = (nickname: string | null): UserProgress | null => {
  if (!nickname) return null;
  const users = getAllUsers();
  return users[nickname] || {
    nickname,
    role: 'santri',
    iqra: { jilid: 1, halaman: 1, selesai: [] },
    hijaiyahScore: 0,
    doaHafal: [],
    lastActive: new Date().toISOString(),
    poin: 0,
    streak: 1,
  };
};

export const updateUserProgress = (nickname: string | null, updates: Partial<UserProgress>) => {
  if (!nickname) return;
  const users = getAllUsers();
  const current = users[nickname] || {
    nickname,
    role: 'santri',
    iqra: { jilid: 1, halaman: 1, selesai: [] },
    hijaiyahScore: 0,
    doaHafal: [],
    lastActive: new Date().toISOString(),
    poin: 0,
    streak: 1,
  };
  
  users[nickname] = { ...current, ...updates, lastActive: new Date().toISOString() };
  saveAllUsers(users);
};

export const updateIqraProgress = (nickname: string | null, jilid: number, halaman: number, markDoneId?: string) => {
  if (!nickname) return;
  const user = getUserProgress(nickname);
  if (!user) return;
  
  const updatedIqra = { ...user.iqra, jilid, halaman };
  if (markDoneId && !updatedIqra.selesai.includes(markDoneId)) {
    updatedIqra.selesai = [...updatedIqra.selesai, markDoneId];
  }
  
  updateUserProgress(nickname, { iqra: updatedIqra });
};

// helper to format date
export const formatTimeAgo = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return 'Baru saja';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} menit yang lalu`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} jam yang lalu`;
  if (diffInSeconds < 172800) return 'Kemarin';
  return `${Math.floor(diffInSeconds / 86400)} hari yang lalu`;
};
