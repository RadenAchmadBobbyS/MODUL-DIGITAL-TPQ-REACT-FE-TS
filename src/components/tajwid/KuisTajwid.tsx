import React, { useState } from 'react';
import { MATERI_TAJWID, type HukumTajwid } from '../../constants/tajwid';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';
import { RefreshCw, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const KuisTajwid: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState<HukumTajwid | null>(null);

  const totalQuestions = 10;
  
  // Extract all Hukum for options
  const allHukum: HukumTajwid[] = [];
  MATERI_TAJWID.forEach(m => allHukum.push(...m.hukum));

  const [questions] = useState(() => {
    return Array.from({ length: totalQuestions }).map(() => {
      const target = allHukum[Math.floor(Math.random() * allHukum.length)];
      
      const distractors = allHukum.filter(h => h.id !== target.id)
                                 .sort(() => 0.5 - Math.random())
                                 .slice(0, 3);
      
      // Select a random sample question type: 
      // Type 1: Huruf -> Hukum?
      // Type 2: Contoh -> Hukum?
      const isHurufQuestion = Math.random() > 0.5 && target.huruf[0] !== 'Selain م dan ب';
      
      let qText = '';
      let qBig = '';
      
      if (isHurufQuestion) {
        const h = target.huruf[Math.floor(Math.random() * target.huruf.length)];
        qText = `Jika Nun/Mim Sukun bertemu huruf di atas, apa hukum bacaannya?`;
        qBig = h;
      } else {
        const c = target.contoh[Math.floor(Math.random() * target.contoh.length)];
        qText = `Hukum bacaan apa yang terdapat pada kalimat di atas?`;
        qBig = c.arab;
      }

      return {
        target,
        text: qText,
        bigText: qBig,
        options: [target, ...distractors].sort(() => 0.5 - Math.random())
      };
    });
  });

  const handleAnswer = (selected: HukumTajwid) => {
    if (showExplanation) return;
    
    setSelectedOpt(selected);
    const isCorrect = selected.id === questions[currentQuestion].target.id;
    if (isCorrect) setScore(s => s + 10);
    
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(c => c + 1);
      setShowExplanation(false);
      setSelectedOpt(null);
    } else {
      setIsFinished(true);
      const prevData = JSON.parse(localStorage.getItem('tpq_tajwid') || '{}');
      const kuisScores = prevData.kuisScores || [];
      kuisScores.push({ score, date: new Date().toISOString() });
      localStorage.setItem('tpq_tajwid', JSON.stringify({ ...prevData, kuisScores }));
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
        <h2 className="text-3xl font-black text-slate-800 mb-2">Kuis Tajwid Selesai!</h2>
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
      <div className="flex justify-between items-center bg-purple-600 text-white p-4 rounded-2xl shadow-sm">
        <div className="font-bold">Kuis Tajwid</div>
        <div className="font-bold bg-white/20 px-3 py-1 rounded-full">Soal {currentQuestion + 1} / {totalQuestions}</div>
      </div>
      
      <ProgressBar progress={(currentQuestion / totalQuestions) * 100} height="h-3" color="bg-purple-500" />

      <Card className="text-center py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            <div className="text-6xl md:text-7xl font-arabic text-purple-600 mb-6 min-h-[120px] flex items-center justify-center bg-purple-50 rounded-2xl p-4">
              {q.bigText}
            </div>
            <p className="text-xl font-bold text-slate-700 mb-8 px-4">{q.text}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              {q.options.map((opt) => {
                const isSelected = selectedOpt?.id === opt.id;
                const isCorrectOption = q.target.id === opt.id;
                
                let btnClass = "bg-slate-50 border-slate-200 hover:bg-purple-50 hover:border-purple-300";
                
                if (showExplanation) {
                  if (isCorrectOption) btnClass = "bg-emerald-100 border-emerald-500 text-emerald-800";
                  else if (isSelected) btnClass = "bg-rose-100 border-rose-500 text-rose-800";
                  else btnClass = "bg-slate-100 border-slate-200 opacity-50";
                }

                return (
                  <button 
                    key={opt.id} 
                    disabled={showExplanation}
                    onClick={() => handleAnswer(opt)}
                    className={`p-4 rounded-2xl border-2 font-bold transition-all text-lg flex items-center justify-between ${btnClass}`}
                  >
                    <span>{opt.nama}</span>
                    {showExplanation && isCorrectOption && <CheckCircle2 className="text-emerald-500" />}
                    {showExplanation && isSelected && !isCorrectOption && <XCircle className="text-rose-500" />}
                  </button>
                );
              })}
            </div>

            {showExplanation && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 pt-6 border-t-2 border-slate-100"
              >
                <div className={`p-4 rounded-xl mb-6 font-bold ${selectedOpt?.id === q.target.id ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                  {selectedOpt?.id === q.target.id ? 'Tepat Sekali! 🎉' : 'Kurang Tepat! 😅'}
                  <div className="text-sm font-normal mt-2 text-slate-700">
                    Penjelasan: {q.target.nama} ({q.target.definisi})
                  </div>
                </div>
                
                <Button variant="primary" size="lg" className="w-full justify-center bg-purple-600 hover:bg-purple-700 border-purple-800" onClick={nextQuestion}>
                  Lanjut ke Soal Berikutnya
                </Button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </Card>
    </div>
  );
};
