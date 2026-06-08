import React, { useState } from 'react';
import { HIJAIYAH, type HurufHijaiyah } from '../../constants/hijaiyah';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { ProgressBar } from '../ui/ProgressBar';
import { RefreshCw, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const KuisHijaiyah: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const totalQuestions = 10;
  
  // Basic question generator
  const [questions] = useState(() => {
    return Array.from({ length: totalQuestions }).map(() => {
      const target = HIJAIYAH[Math.floor(Math.random() * HIJAIYAH.length)];
      const distractors = HIJAIYAH.filter(h => h.id !== target.id)
                                 .sort(() => 0.5 - Math.random())
                                 .slice(0, 3);
      return {
        target,
        options: [target, ...distractors].sort(() => 0.5 - Math.random())
      };
    });
  });

  const handleAnswer = (selected: HurufHijaiyah) => {
    const isCorrect = selected.id === questions[currentQuestion].target.id;
    if (isCorrect) {
      setScore(s => s + 10);
    }
    
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(c => c + 1);
    } else {
      setIsFinished(true);
      // Save score to localStorage
      const prevData = JSON.parse(localStorage.getItem('tpq_hijaiyah') || '{}');
      const kuisScores = prevData.kuisScores || [];
      kuisScores.push({ score: score + (isCorrect ? 10 : 0), date: new Date().toISOString() });
      localStorage.setItem('tpq_hijaiyah', JSON.stringify({ ...prevData, kuisScores }));
    }
  };

  if (isFinished) {
    const stars = score >= 80 ? 3 : score >= 50 ? 2 : 1;
    return (
      <Card className="text-center py-12">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex justify-center gap-2 mb-6 text-5xl">
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i} className={i < stars ? 'text-amber-400' : 'text-slate-200 grayscale'}>⭐</span>
          ))}
        </motion.div>
        <h2 className="text-3xl font-black text-slate-800 mb-2">Kuis Selesai!</h2>
        <p className="text-xl text-slate-600 mb-8">Skor kamu: <span className="font-bold text-blue-600">{score}</span> / 100</p>
        
        <div className="flex justify-center gap-4">
          <Button variant="secondary" onClick={() => window.location.reload()} icon={<RefreshCw />}>Ulangi Kuis</Button>
          <Button variant="primary" onClick={onBack} icon={<ArrowRight />}>Kembali ke Materi</Button>
        </div>
      </Card>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex justify-between items-center bg-blue-500 text-white p-4 rounded-2xl shadow-sm">
        <div className="font-bold">Kuis Hijaiyah</div>
        <div className="font-bold bg-white/20 px-3 py-1 rounded-full">Soal {currentQuestion + 1} / {totalQuestions}</div>
      </div>
      
      <ProgressBar progress={(currentQuestion / totalQuestions) * 100} height="h-3" color="bg-blue-400" />

      <Card className="text-center py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            <div className="text-8xl font-arabic text-blue-600 mb-8">{q.target.huruf}</div>
            <p className="text-xl font-bold text-slate-700 mb-8">Apa nama huruf di atas?</p>

            <div className="grid grid-cols-2 gap-4">
              {q.options.map((opt) => (
                <Button 
                  key={opt.id} 
                  variant="ghost" 
                  onClick={() => handleAnswer(opt)}
                  className="p-6 h-auto text-xl bg-slate-50 border-2 border-slate-200 hover:bg-blue-50 hover:border-blue-300"
                >
                  {opt.nama}
                </Button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </Card>
    </div>
  );
};
