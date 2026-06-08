import React, { useMemo } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Card } from '../../components/ui/Card';
import { Users, BookOpen, Star, Clock } from 'lucide-react';
import { getAllUsers, formatTimeAgo } from '../../utils/storage';

export const DashboardGuru: React.FC = () => {
  const { nickname } = useAuth();
  
  const santriList = useMemo(() => {
    const users = getAllUsers();
    return Object.values(users)
      .filter(u => u.role === 'santri')
      .map((u, index) => ({
        id: index + 1,
        nama: u.nickname,
        iqra: `Jilid ${u.iqra?.jilid || 1}`,
        hijaiyahScore: u.hijaiyahScore || 0,
        doaHafal: u.doaHafal?.length || 0,
        lastActive: formatTimeAgo(u.lastActive)
      }));
  }, []);

  const stats = [
    { title: 'Total Santri', value: santriList.length, icon: <Users className="w-8 h-8 text-blue-500" />, bg: 'bg-blue-100' },
    { title: 'Aktif Hari Ini', value: santriList.filter(s => s.lastActive.includes('Baru') || s.lastActive.includes('jam') || s.lastActive.includes('menit')).length, icon: <Clock className="w-8 h-8 text-emerald-500" />, bg: 'bg-emerald-100' },
    { title: 'Rata-rata Hijaiyah', value: santriList.length ? Math.round(santriList.reduce((acc, curr) => acc + curr.hijaiyahScore, 0) / santriList.length) : 0, icon: <Star className="w-8 h-8 text-amber-500" />, bg: 'bg-amber-100' },
    { title: 'Total Modul', value: 4, icon: <BookOpen className="w-8 h-8 text-purple-500" />, bg: 'bg-purple-100' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-6xl mx-auto">
      <header className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-8 rounded-3xl shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Selamat datang, Ustadz/Ustadzah {nickname}! 👋</h1>
          <p className="text-emerald-50">Pantau perkembangan santri-santri TPQ Digital hari ini.</p>
        </div>
      </header>

      {/* TODO: Sambungkan ke Supabase */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx} className="flex items-center gap-4 p-6 hover:shadow-md transition-shadow cursor-default">
            <div className={`${stat.bg} p-4 rounded-2xl`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-slate-500 font-bold text-sm uppercase tracking-wider">{stat.title}</p>
              <p className="text-3xl font-black text-slate-800">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden p-0">
        <div className="p-6 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800">Daftar Progres Santri</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 uppercase text-xs tracking-wider border-b-2 border-slate-100">
                <th className="p-4 font-bold">Nama Santri</th>
                <th className="p-4 font-bold text-center">Level Iqra</th>
                <th className="p-4 font-bold text-center">Skor Hijaiyah</th>
                <th className="p-4 font-bold text-center">Doa Hafal</th>
                <th className="p-4 font-bold text-right">Terakhir Aktif</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {santriList.map((santri) => (
                <tr key={santri.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-bold text-slate-800 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs">
                      {santri.nama.charAt(0)}
                    </div>
                    {santri.nama}
                  </td>
                  <td className="p-4 text-center font-bold text-blue-600 bg-blue-50/50">{santri.iqra}</td>
                  <td className="p-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      santri.hijaiyahScore >= 80 ? 'bg-emerald-100 text-emerald-700' : 
                      santri.hijaiyahScore >= 60 ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                      {santri.hijaiyahScore}
                    </span>
                  </td>
                  <td className="p-4 text-center font-bold text-slate-600">{santri.doaHafal} / 15</td>
                  <td className="p-4 text-right text-slate-500 text-sm">{santri.lastActive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
