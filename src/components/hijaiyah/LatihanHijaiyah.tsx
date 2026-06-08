import React, { useState, useEffect } from 'react';
import { HIJAIYAH, type HurufHijaiyah } from '../../constants/hijaiyah';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { ProgressBar } from '../ui/ProgressBar';
import { useAudio } from '../../hooks/useAudio';
import { Volume2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const LatihanHijaiyah: React.FC = () => {
  const [mode, setMode] = useState<'pilih_nama' | 'pilih_huruf'>('pilih_nama');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [targetHuruf, setTargetHuruf] = useState<HurufHijaiyah>(HIJAIYAH[0]);
  const [options, setOptions] = useState<HurufHijaiyah[]>([]);
  const [selected, setSelected] = useState<HurufHijaiyah | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  
  const { playArabic, playEffect } = useAudio();
  const totalQuestions = 10;

  useEffect(() => {
    generateQuestion();
  }, [currentQuestion, mode]);

  const generateQuestion = () => {
    setSelected(null);
    setIsCorrect(null);
    
    // Pick a random target
    const target = HIJAIYAH[Math.floor(Math.random() * HIJAIYAH.length)];
    setTargetHuruf(target);
    
    // Pick 3 random distractors
    const distractors = HIJAIYAH.filter(h => h.id !== target.id)
                               .sort(() => 0.5 - Math.random())
                               .slice(0, 3);
    
    const allOptions = [target, ...distractors].sort(() => 0.5 - Math.random());
    setOptions(allOptions);
    
    if (mode === 'pilih_huruf') {
      setTimeout(() => playArabic(target.nama), 500);
    }
  };

  const handleSelect = (option: HurufHijaiyah) => {
    if (selected) return; // Prevent multiple clicks
    
    setSelected(option);
    const correct = option.id === targetHuruf.id;
    setIsCorrect(correct);
    
    if (correct) {
      playEffect('success');
    } else {
      playEffect('wrong');
    }
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      // Done with practice
      setCurrentQuestion(0);
      setMode(mode === 'pilih_nama' ? 'pilih_huruf' : 'pilih_nama');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm">
        <h2 className="font-bold text-lg text-slate-800">
          Latihan: {mode === 'pilih_nama' ? 'Tebak Nama Huruf' : 'Dengar & Pilih Huruf'}
        </h2>
        <div className="text-sm font-bold text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">
          {currentQuestion + 1} / {totalQuestions}
        </div>
      </div>
      
      <ProgressBar progress={((currentQuestion) / totalQuestions) * 100} height="h-2" color="bg-emerald-500" />

      <Card className="text-center py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex flex-col items-center"
          >
            {mode === 'pilih_nama' ? (
              <>
                <div className="text-9xl font-arabic text-emerald-600 mb-8">{targetHuruf.huruf}</div>
                <p className="text-xl font-bold text-slate-700 mb-6">Huruf apakah ini?</p>
              </>
            ) : (
              <>
                <button 
                  onClick={() => playArabic(targetHuruf.nama)}
                  className="w-32 h-32 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center mb-8 hover:bg-blue-200 transition-colors"
                >
                  <Volume2 className="w-16 h-16" />
                </button>
                <p className="text-xl font-bold text-slate-700 mb-6">Huruf manakah yang berbunyi seperti di atas?</p>
              </>
            )}

            <div className="grid grid-cols-2 gap-4 w-full max-w-md">
              {options.map((opt) => (
                <motion.button
                  key={opt.id}
                  whileHover={{ scale: selected ? 1 : 1.05 }}
                  whileTap={{ scale: selected ? 1 : 0.95 }}
                  onClick={() => handleSelect(opt)}
                  disabled={selected !== null}
                  className={`p-6 rounded-2xl font-bold text-xl transition-all border-b-4 ${
                    selected === null 
                      ? 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                      : opt.id === targetHuruf.id
                        ? 'bg-emerald-500 text-white border-emerald-700 shadow-lg scale-105 z-10'
                        : selected.id === opt.id
                          ? 'bg-rose-500 text-white border-rose-700 opacity-50'
                          : 'bg-slate-50 text-slate-400 border-slate-200 opacity-50'
                  } ${mode === 'pilih_huruf' ? 'font-arabic text-5xl' : ''}`}
                >
                  {mode === 'pilih_nama' ? opt.nama : opt.huruf}
                </motion.button>
              ))}
            </div>

            {selected && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 flex flex-col items-center"
              >
                <p className={`font-bold text-2xl mb-4 ${isCorrect ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {isCorrect ? 'Masya Allah, Benar!' : `Kurang tepat, yang benar adalah ${targetHuruf.nama}`}
                </p>
                <Button onClick={handleNext} variant="primary" size="lg" icon={<ArrowRight />}>
                  {currentQuestion < totalQuestions - 1 ? 'Soal Berikutnya' : 'Selesai Latihan'}
                </Button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </Card>
    </div>
  );
};
