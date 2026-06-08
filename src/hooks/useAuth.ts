import { useAuthStore } from '../store/authStore';

export const useAuth = () => {
  const { nickname, role, isLoggedIn, login, logout } = useAuthStore();

  return {
    nickname,
    role,
    isLoggedIn,
    login,
    logout
  };
};
