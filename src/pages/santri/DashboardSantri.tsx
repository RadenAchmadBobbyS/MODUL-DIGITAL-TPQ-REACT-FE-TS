import React, { useEffect, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { BookOpen, Book, Star, Heart, Flame, Trophy, Bot } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useAgentStore } from '../../store/agentStore';
import { DOA_DATA } from '../../constants/doa';
import { getUserProgress } from '../../utils/storage';

export const DashboardSantri: React.FC = () => {
  const navigate = useNavigate();
  const { nickname } = useAuth();
  const { toggleChat } = useAgentStore();

  const [stats, setStats] = useState({
    hijaiyahScore: 0,
    iqraJilid: 1,
    iqraHal: 1,
    tajwidScore: 0,
    doaHafal: 0,
    streak: 3,
    poin: 150
  });

  useEffect(() => {
    const userProgress = getUserProgress(nickname);
    if (!userProgress) return;

    setStats({
      hijaiyahScore: userProgress.hijaiyahScore || 0,
      iqraJilid: userProgress.iqra?.jilid || 1,
      iqraHal: userProgress.iqra?.halaman || 1,
      tajwidScore: 0, // Mock for now until tajwid is saved
      doaHafal: userProgress.doaHafal?.length || 0,
      streak: userProgress.streak || 1,
      poin: userProgress.poin || 0
    });
  }, [nickname]);

  const modules = [
    { title: 'Hijaiyah', desc: `Skor Terakhir: ${stats.hijaiyahScore}`, icon: <BookOpen className="w-8 h-8 text-emerald-500" />, progress: stats.hijaiyahScore, path: '/hijaiyah', color: 'bg-emerald-100' },
    { title: `Iqra Jilid ${stats.iqraJilid}`, desc: `Halaman ${stats.iqraHal}`, icon: <Book className="w-8 h-8 text-amber-500" />, progress: (stats.iqraHal / 30) * 100, path: '/iqra', color: 'bg-amber-100' },
    { title: 'Tajwid Dasar', desc: `Skor Terakhir: ${stats.tajwidScore}`, icon: <Star className="w-8 h-8 text-purple-500" />, progress: stats.tajwidScore, path: '/tajwid', color: 'bg-purple-100' },
    { title: 'Doa Harian', desc: `${stats.doaHafal} / ${DOA_DATA.length} Hafal`, icon: <Heart className="w-8 h-8 text-rose-500" />, progress: (stats.doaHafal / DOA_DATA.length) * 100, path: '/doa', color: 'bg-rose-100' },
  ];

  return (
    <div className="space-y-4 lg:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 lg:gap-4 bg-white p-4 lg:p-6 rounded-2xl lg:rounded-3xl shadow-sm border-2 border-slate-100">
        <div>
          <h1 className="text-xl lg:text-3xl font-bold text-slate-800">Assalamu'alaikum, {nickname}! 👋</h1>
          <p className="text-slate-500 text-xs lg:text-base mt-1">Siap belajar Al-Quran hari ini?</p>
        </div>
        <div className="flex w-full md:w-auto gap-3 lg:gap-4">
          <div className="flex-1 flex items-center gap-3 bg-gradient-to-br from-orange-400 to-rose-500 px-4 py-3 lg:px-5 lg:py-3 rounded-2xl shadow-lg shadow-orange-500/30 text-white transform hover:scale-105 hover:-translate-y-1 transition-all cursor-default">
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              <Flame className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
            </div>
            <div>
              <p className="text-[10px] lg:text-xs font-bold text-orange-100 uppercase tracking-wider">Streak</p>
              <p className="font-black text-sm lg:text-lg">{stats.streak} Hari</p>
            </div>
          </div>
          <div className="flex-1 flex items-center gap-3 bg-gradient-to-br from-amber-400 to-orange-500 px-4 py-3 lg:px-5 lg:py-3 rounded-2xl shadow-lg shadow-amber-500/30 text-white transform hover:scale-105 hover:-translate-y-1 transition-all cursor-default">
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              <Trophy className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
            </div>
            <div>
              <p className="text-[10px] lg:text-xs font-bold text-amber-100 uppercase tracking-wider">Poin</p>
              <p className="font-black text-sm lg:text-lg">{stats.poin}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
        {modules.map((mod, index) => (
          <Card 
            key={index} 
            className="group p-4 lg:p-6 cursor-pointer hover:scale-105 hover:shadow-xl transition-all duration-300 relative overflow-hidden border-2 border-transparent hover:border-slate-100 flex flex-col justify-between"
            onClick={() => navigate(mod.path)}
          >
            <div>
              <div className={`w-10 h-10 lg:w-16 lg:h-16 rounded-xl lg:rounded-2xl ${mod.color} flex items-center justify-center mb-3 lg:mb-4 group-hover:-rotate-12 transition-transform`}>
                <div className="scale-75 lg:scale-100 flex items-center justify-center">
                  {mod.icon}
                </div>
              </div>
              <h3 className="text-sm lg:text-xl font-bold text-slate-800 mb-1 leading-tight">{mod.title}</h3>
              <p className="text-[10px] lg:text-sm font-bold text-slate-500 mb-3 lg:mb-4 line-clamp-1">{mod.desc}</p>
            </div>
            <ProgressBar progress={Math.min(100, Math.max(0, mod.progress))} height="h-2" color="bg-blue-500" />
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-4 lg:p-8 relative overflow-hidden border-none cursor-pointer hover:shadow-lg transition-shadow" onClick={toggleChat}>
        <div className="relative z-10 md:w-2/3">
          <h2 className="text-lg lg:text-2xl font-bold mb-1 lg:mb-2 flex items-center gap-2"><Bot className="w-5 h-5 lg:w-6 lg:h-6" /> Tanya Ustadz Zaki</h2>
          <p className="text-blue-100 text-xs lg:text-base mb-3 lg:mb-4 line-clamp-2 lg:line-clamp-none">Ada materi yang kurang dimengerti? Jangan malu bertanya! Ustadz Zaki siap membantu menjawab pertanyaanmu kapan saja.</p>
          <button className="bg-white text-blue-600 px-4 py-2 lg:px-6 lg:py-2 rounded-lg lg:rounded-xl font-bold text-xs lg:text-base hover:bg-blue-50 transition-colors">
            Mulai Obrolan
          </button>
        </div>
        <div className="hidden sm:block absolute right-0 bottom-0 text-9xl opacity-20 -mr-4 -mb-4 rotate-12">🤔</div>
      </Card>
    </div>
  );
};
