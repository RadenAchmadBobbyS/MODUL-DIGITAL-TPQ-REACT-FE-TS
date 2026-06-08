import React, { useEffect, useState } from 'react';
import { DOA_DATA, type Doa } from '../../constants/doa';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Modal } from '../../components/ui/Modal';
import { Volume2, Star, ArrowLeft, Heart, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { playArabic } from '../../utils/audio';
import { useAuth } from '../../hooks/useAuth';
import { getUserProgress, updateUserProgress } from '../../utils/storage';

export const ModulDoa: React.FC = () => {
  const { nickname } = useAuth();
  const [hafalList, setHafalList] = useState<number[]>([]);
  // Start with null for desktop, or DOA_DATA[0] for mobile
  const [selectedDoa, setSelectedDoa] = useState<Doa | null>(
    window.innerWidth < 1024 ? DOA_DATA[0] : null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const userProgress = getUserProgress(nickname);
    if (userProgress && userProgress.doaHafal) {
      setHafalList(userProgress.doaHafal);
    }
  }, [nickname]);

  const toggleHafal = (id: number) => {
    setHafalList(prev => {
      const newList = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      updateUserProgress(nickname, { doaHafal: newList });
      return newList;
    });
  };

  const closeDetail = () => {
    setSelectedDoa(null);
  };

  const progressHafal = Math.round((hafalList.length / DOA_DATA.length) * 100);

  if (selectedDoa) {
    const isHafal = hafalList.includes(selectedDoa.id);
    return (
      <div className="max-w-3xl mx-auto space-y-4 lg:space-y-6 animate-in fade-in slide-in-from-right-8 duration-300">
        <div className="flex justify-between items-center mb-4">
          <Button variant="ghost" icon={<ArrowLeft />} onClick={closeDetail} className="hidden lg:flex">
            Kembali ke Daftar Doa
          </Button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="lg:hidden flex items-center gap-1 bg-rose-100 text-rose-700 px-3 py-2 rounded-xl font-bold text-sm hover:bg-rose-200 transition-colors shadow-sm w-full justify-center"
          >
            Pilih Doa Lain <ChevronDown className="w-4 h-4 ml-1" />
          </button>
        </div>
        
        <Card className="p-0 overflow-hidden shadow-xl border-t-8 border-t-rose-500 rounded-2xl lg:rounded-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDoa.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <div className="bg-gradient-to-br from-rose-50 to-white p-4 lg:p-8 text-center border-b border-rose-100 relative">
                <div className="text-4xl lg:text-6xl mb-2 lg:mb-4">{selectedDoa.emoji}</div>
                <h2 className="text-xl lg:text-3xl font-black text-slate-800 mb-2">{selectedDoa.nama}</h2>
                <div className="inline-block px-3 py-1 bg-rose-100 text-rose-700 font-bold rounded-full text-xs lg:text-sm mb-4 lg:mb-6 uppercase tracking-wider">
                  {selectedDoa.kategori}
                </div>
                
                <div className="bg-white p-4 lg:p-8 rounded-2xl lg:rounded-3xl shadow-sm border-2 border-rose-100 mb-4 lg:mb-6 relative">
                  <button 
                    onClick={() => playArabic(selectedDoa.arab)}
                    className="absolute -top-4 lg:-top-6 right-4 lg:right-8 bg-rose-500 hover:bg-rose-600 text-white p-2 lg:p-3 rounded-full shadow-lg transform hover:scale-110 transition-all"
                  >
                    <Volume2 className="w-5 h-5 lg:w-6 lg:h-6" />
                  </button>
                  
                  <p className="font-arabic text-3xl lg:text-5xl text-slate-800 leading-[1.8] text-center">{selectedDoa.arab}</p>
                </div>
                
                <p className="font-bold text-rose-700 text-sm lg:text-lg mb-1 lg:mb-2">{selectedDoa.latin}</p>
                <p className="text-slate-600 italic text-xs lg:text-base">"{selectedDoa.arti}"</p>
              </div>
              
              <div className="p-4 lg:p-8 bg-slate-50 flex flex-col sm:flex-row gap-3 lg:gap-6">
                <div className="flex-1 bg-white p-4 lg:p-6 rounded-xl lg:rounded-2xl border-2 border-slate-100">
                  <h3 className="font-bold text-sm lg:text-base text-slate-700 mb-1 lg:mb-2 flex items-center gap-2">
                    <span className="text-lg lg:text-xl">⏱️</span> Waktu Membaca:
                  </h3>
                  <p className="text-xs lg:text-base text-slate-600">{selectedDoa.waktuBaca}</p>
                </div>
                <div className="flex-1 bg-white p-4 lg:p-6 rounded-xl lg:rounded-2xl border-2 border-slate-100">
                  <h3 className="font-bold text-sm lg:text-base text-slate-700 mb-1 lg:mb-2 flex items-center gap-2">
                    <span className="text-lg lg:text-xl">🌟</span> Keutamaan:
                  </h3>
                  <p className="text-xs lg:text-base text-slate-600">{selectedDoa.keutamaan}</p>
                </div>
              </div>
              
              <div className="p-4 lg:p-6 bg-white border-t border-slate-100 flex justify-center">
                <Button 
                  size="lg"
                  variant={isHafal ? "secondary" : "primary"}
                  className={isHafal ? "bg-amber-100 text-amber-600 hover:bg-amber-200 border-amber-300 w-full sm:w-auto" : "bg-rose-500 hover:bg-rose-600 w-full sm:w-auto"}
                  icon={<Star className={isHafal ? "fill-amber-500 text-amber-500 w-5 h-5" : "w-5 h-5"} />}
                  onClick={() => toggleHafal(selectedDoa.id)}
                >
                  {isHafal ? "Sudah Hafal!" : "Tandai Sudah Hafal"}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </Card>

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Pilih Doa Harian">
          <div className="flex flex-col gap-2">
            {DOA_DATA.map((doa) => {
              const doaHafal = hafalList.includes(doa.id);
              return (
                <button
                  key={doa.id}
                  onClick={() => {
                    setSelectedDoa(doa);
                    setIsModalOpen(false);
                  }}
                  className={`w-full text-left p-3 rounded-xl flex items-center justify-between border-2 transition-colors ${
                    selectedDoa.id === doa.id
                      ? 'bg-rose-50 border-rose-200'
                      : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{doa.emoji}</span>
                    <div>
                      <div className={`font-bold ${selectedDoa.id === doa.id ? 'text-rose-700' : 'text-slate-700'}`}>
                        {doa.nama}
                      </div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{doa.kategori}</div>
                    </div>
                  </div>
                  {doaHafal && <Star className="w-4 h-4 fill-amber-500 text-amber-500" />}
                </button>
              );
            })}
          </div>
        </Modal>
      </div>
    );
  }

  // The Grid View (Only visible on Desktop when selectedDoa is null)
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="bg-gradient-to-r from-rose-500 to-pink-500 text-white p-8 rounded-3xl shadow-lg relative overflow-hidden flex flex-col md:flex-row gap-6 justify-between items-center">
        <div className="relative z-10 w-full md:w-1/2">
          <h1 className="text-3xl font-black mb-2 flex items-center gap-2">
            <Heart className="fill-white" /> Modul Doa Harian
          </h1>
          <p className="text-rose-100 text-lg">Hafalkan doa sehari-hari untuk mendapat berkah di setiap aktivitasmu!</p>
        </div>
        
        <div className="relative z-10 w-full md:w-1/3 bg-white/20 p-4 rounded-2xl backdrop-blur-sm border border-white/30 text-center">
          <h3 className="font-bold text-lg mb-2">Progres Hafalan</h3>
          <ProgressBar progress={progressHafal} height="h-4" color="bg-white" />
          <p className="mt-2 font-bold text-sm">
            {hafalList.length} dari {DOA_DATA.length} Doa dihafal
          </p>
        </div>
        
        <div className="absolute left-0 bottom-0 opacity-10 text-9xl font-arabic -mb-10 ml-4">دعاء</div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {DOA_DATA.map((doa, idx) => {
            const isHafal = hafalList.includes(doa.id);
            return (
              <motion.div
                key={doa.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card 
                  className={`h-full cursor-pointer transition-all hover:-translate-y-2 hover:shadow-xl border-2 ${
                    isHafal ? 'bg-amber-50 border-amber-200' : 'bg-white border-slate-100 hover:border-rose-300'
                  }`}
                  onClick={() => setSelectedDoa(doa)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl bg-rose-50 w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm">
                      {doa.emoji}
                    </div>
                    {isHafal && (
                      <div className="bg-amber-100 text-amber-600 p-2 rounded-full" title="Sudah hafal">
                        <Star className="w-5 h-5 fill-amber-500" />
                      </div>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{doa.nama}</h3>
                  <div className="text-xs font-bold text-rose-500 uppercase tracking-wider bg-rose-50 px-3 py-1 rounded-full w-max">
                    {doa.kategori}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};
