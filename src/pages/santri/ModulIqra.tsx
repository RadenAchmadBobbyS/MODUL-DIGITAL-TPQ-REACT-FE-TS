import React, { useState, useEffect, useRef } from 'react';
import { IQRA_DATA } from '../../constants/iqra';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { useAudio } from '../../hooks/useAudio';
import { ChevronLeft, ChevronRight, Mic, CheckCircle, Play, StopCircle, ChevronDown, Book } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import { getUserProgress, updateIqraProgress } from '../../utils/storage';

export const ModulIqra: React.FC = () => {
  const [jilid, setJilid] = useState(1);
  const [halaman, setHalaman] = useState(1);
  const [isRecording, setIsRecording] = useState(false);
  const [recordURL, setRecordURL] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { nickname } = useAuth();
  const { playArabic } = useAudio();
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const firstTextRef = useRef<HTMLButtonElement | null>(null);

  // Get data for current jilid
  const jilidData = IQRA_DATA.filter(d => d.jilid === jilid);
  const maxHalaman = jilidData.length > 0 ? Math.max(...jilidData.map(d => d.halaman)) : 1;
  const currentPageData = jilidData.find(d => d.halaman === halaman) || jilidData[0];

  useEffect(() => {
    // Load progress
    const userProgress = getUserProgress(nickname);
    if (userProgress && userProgress.iqra) {
      setJilid(userProgress.iqra.jilid);
      setHalaman(userProgress.iqra.halaman);
    }
  }, [nickname]);

  const saveProgress = (newJilid: number, newHal: number) => {
    updateIqraProgress(nickname, newJilid, newHal);
  };

  const markDone = () => {
    const pageId = `J${jilid}H${halaman}`;
    updateIqraProgress(nickname, jilid, halaman, pageId);
    
    // Auto next page
    if (halaman < maxHalaman) {
      handleNav(halaman + 1);
    }
  };

  const handleNav = (newHal: number) => {
    if (newHal >= 1 && newHal <= maxHalaman) {
      setHalaman(newHal);
      saveProgress(jilid, newHal);
      setRecordURL(null); // reset recording on page change
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob);
        setRecordURL(audioUrl);
      };

      mediaRecorder.start();
      setIsRecording(true);
      // Auto-scroll to first text
      if (firstTextRef.current) {
        firstTextRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } catch (err) {
      console.error('Microphone access denied:', err);
      alert('Tolong izinkan akses mikrofon ya supaya bisa merekam suara!');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      // Stop all tracks to release mic
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  const playRecord = () => {
    if (recordURL) {
      const audio = new Audio(recordURL);
      audio.play();
    }
  };

  return (
    <div className="space-y-4 lg:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Tabs Jilid */}
      <div className="bg-amber-500 text-white p-4 lg:p-6 rounded-2xl lg:rounded-3xl shadow-sm border border-amber-600 flex justify-between items-center relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-xl lg:text-3xl font-bold mb-1 flex items-center gap-2"><Book className="w-5 h-5 lg:w-8 lg:h-8" /> Modul Iqra</h1>
          <p className="text-amber-100 text-xs lg:text-base">Membaca Al-Quran mulai dari dasar.</p>
        </div>
        
        <div className="relative z-10 flex gap-2">
          {/* Mobile Button */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="lg:hidden flex items-center gap-1 bg-white text-amber-600 px-3 py-2 rounded-xl font-bold text-xs hover:bg-amber-50 shadow-sm"
          >
            Iqra Jilid {jilid} <ChevronDown className="w-4 h-4" />
          </button>
        </div>
        <div className="absolute right-0 top-0 -mt-8 -mr-8 text-8xl opacity-10 font-arabic">اقرأ</div>
      </div>

      {/* Desktop Horizontal Tabs */}
      <div className="hidden lg:flex bg-white p-4 rounded-3xl shadow-sm border border-slate-100 overflow-x-auto gap-2 no-scrollbar">
        {[1, 2, 3, 4, 5, 6].map(j => (
          <button
            key={j}
            onClick={() => {
              setJilid(j);
              setHalaman(1);
              saveProgress(j, 1);
            }}
            className={`min-w-fit px-6 py-3 rounded-2xl font-bold transition-all ${
              jilid === j
                ? 'bg-amber-500 text-white shadow-md transform -translate-y-1'
                : 'bg-amber-50 text-amber-600 hover:bg-amber-100'
            }`}
          >
            Iqra Jilid {j}
          </button>
        ))}
      </div>

      <Card className="p-0 overflow-hidden border-2 border-amber-200">
        {/* Page Nav */}
        <div className="bg-amber-100 p-4 flex justify-between items-center">
          <Button 
            variant="ghost" 
            onClick={() => handleNav(halaman - 1)} 
            disabled={halaman === 1}
            className="text-amber-800 hover:bg-amber-200"
            icon={<ChevronLeft />}
          >
            Sblm
          </Button>
          <div className="font-bold text-amber-900 text-lg">
            Halaman {halaman} dari {maxHalaman}
          </div>
          <Button 
            variant="ghost" 
            onClick={() => handleNav(halaman + 1)} 
            disabled={halaman === maxHalaman}
            className="text-amber-800 hover:bg-amber-200 flex-row-reverse"
            icon={<ChevronRight />}
          >
            Lanjut
          </Button>
        </div>

        {/* Content */}
        <div className="p-8 min-h-[400px] flex flex-col justify-center items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`J${jilid}H${halaman}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full text-center"
            >
              <h3 className="text-amber-700 font-bold mb-8 text-xl border-b-2 border-amber-200 pb-2 inline-block">
                {currentPageData?.judul || `Latihan Halaman ${halaman}`}
              </h3>

              {currentPageData ? (
                <div className="space-y-12">
                  {currentPageData.baris.map((baris, barisIdx) => (
                    <div key={baris.id} className="flex justify-center gap-6 flex-row-reverse flex-wrap">
                      {baris.teks.map((teks, idx) => (
                        <button
                          key={idx}
                          ref={barisIdx === 0 && idx === 0 ? firstTextRef : null}
                          onClick={() => playArabic(teks)}
                          className="text-5xl md:text-7xl font-arabic text-slate-800 hover:text-amber-600 hover:scale-110 transition-transform cursor-pointer px-4 py-2 rounded-2xl hover:bg-amber-50"
                        >
                          {teks}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400">Data halaman ini belum tersedia.</p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Action Bar */}
        <div className="bg-slate-50 p-6 border-t-2 border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex gap-4 items-center">
            {isRecording ? (
              <Button 
                variant="primary" 
                className="bg-rose-500 hover:bg-rose-600 border-rose-700 shadow-rose-200 animate-pulse"
                icon={<StopCircle />}
                onClick={stopRecording}
              >
                Berhenti Rekam
              </Button>
            ) : (
              <Button 
                variant="secondary" 
                className="bg-sky-100 text-sky-600 hover:bg-sky-200 border-sky-300"
                icon={<Mic />}
                onClick={startRecording}
              >
                Rekam Suara
              </Button>
            )}

            {recordURL && (
              <Button 
                variant="ghost" 
                icon={<Play />}
                onClick={playRecord}
                className="text-sky-600 hover:bg-sky-100"
              >
                Dengar
              </Button>
            )}
          </div>

          <Button 
            variant="primary" 
            className="bg-emerald-500 hover:bg-emerald-600 border-emerald-700"
            icon={<CheckCircle />}
            onClick={markDone}
          >
            Tandai Selesai
          </Button>
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Pilih Jilid Iqra">
        <div className="flex flex-col gap-2">
          {[1, 2, 3, 4, 5, 6].map((j) => (
            <button
              key={j}
              onClick={() => {
                setJilid(j);
                setHalaman(1);
                saveProgress(j, 1);
                setIsModalOpen(false);
              }}
              className={`w-full text-left p-4 rounded-xl font-bold flex items-center justify-between border-2 transition-colors ${
                jilid === j
                  ? 'bg-amber-50 border-amber-200 text-amber-700'
                  : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-100 text-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">📖</span>
                Iqra Jilid {j}
              </div>
              {jilid === j && <CheckCircle className="w-5 h-5 text-amber-500" />}
            </button>
          ))}
        </div>
      </Modal>
    </div>
  );
};
