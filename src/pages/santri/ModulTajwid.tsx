import React, { useState } from "react";
import { MATERI_TAJWID } from "../../constants/tajwid";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Modal } from "../../components/ui/Modal";
import { KuisTajwid } from "../../components/tajwid/KuisTajwid";
import { Volume2, Target, BookOpen, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { playArabicText } from "../../utils/audio";

export const ModulTajwid: React.FC = () => {
  const [activeTab, setActiveTab] = useState(MATERI_TAJWID[0].id);
  const [isKuisMode, setIsKuisMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currentMateri =
    MATERI_TAJWID.find((m) => m.id === activeTab) || MATERI_TAJWID[0];

  if (isKuisMode) {
    return <KuisTajwid onBack={() => setIsKuisMode(false)} />;
  }

  return (
    <div className="space-y-4 lg:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-purple-600 text-white p-4 lg:p-6 rounded-2xl lg:rounded-3xl shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex-1">
          <h1 className="text-xl lg:text-3xl font-bold mb-1 lg:mb-2">
            Modul Tajwid
          </h1>
          <p className="text-purple-100 text-xs lg:text-base line-clamp-1">
            Belajar hukum bacaan agar tartil seperti qari!
          </p>
        </div>
        <div className="absolute right-0 top-0 opacity-10 text-9xl font-arabic -mt-10 mr-4">
          نْ
        </div>

        <div className="relative z-10 flex gap-2 w-full md:w-auto">
          <Button
            variant="primary"
            onClick={() => setIsModalOpen(true)}
            className="flex-1 md:flex-none font-bold bg-purple-500 hover:bg-purple-400 border-purple-400 text-sm py-2 px-3 lg:px-4 text-white"
          >
            Pilih Materi <ChevronDown className="w-4 h-4 ml-1" />
          </Button>
          <Button
            variant="primary"
            icon={<Target className="w-4 h-4 lg:w-5 lg:h-5" />}
            onClick={() => setIsKuisMode(true)}
            className="flex-1 md:flex-none font-bold bg-purple-500 hover:bg-purple-400 border-purple-400 text-sm py-2 px-3 lg:px-4 text-white"
          >
            Kuis
          </Button>
        </div>
      </header>

      {/* Horizontal Nav Only on Desktop */}
      <div className="hidden lg:flex overflow-x-auto gap-2 bg-white p-2 rounded-2xl shadow-sm border border-slate-100 no-scrollbar">
        {MATERI_TAJWID.map((materi) => (
          <button
            key={materi.id}
            onClick={() => setActiveTab(materi.id)}
            className={`min-w-fit px-5 py-3 rounded-xl font-bold flex items-center gap-3 transition-colors ${
              activeTab === materi.id
                ? `bg-purple-100 text-purple-700`
                : "text-slate-500 hover:bg-slate-50"
            }`}
          >
            <span className="text-2xl font-arabic">{materi.icon}</span>
            {materi.judul}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="space-y-6"
        >
          {currentMateri.hukum.map((hukum, idx) => (
            <Card
              key={hukum.id}
              className="overflow-hidden p-0 border-l-8 border-l-purple-500"
            >
              <div
                className={`p-4 lg:p-6 border-b border-slate-100 bg-gradient-to-r from-purple-50 to-white`}
              >
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div>
                    <h2 className="text-xl lg:text-2xl font-black text-slate-800 flex items-center gap-2">
                      <span className="bg-purple-600 text-white w-6 h-6 lg:w-8 lg:h-8 flex items-center justify-center rounded-full text-xs lg:text-sm font-bold shadow-md">
                        {idx + 1}
                      </span>
                      {hukum.nama}
                    </h2>
                    <p className="text-slate-600 mt-2 text-sm lg:text-lg">
                      {hukum.definisi}
                    </p>
                  </div>

                  <div className="bg-white px-3 py-2 lg:px-4 lg:py-2 rounded-xl shadow-sm border-2 border-slate-100 text-center">
                    <div className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Huruf
                    </div>
                    <div className="font-arabic text-xl lg:text-2xl text-purple-600 font-bold space-x-2">
                      {hukum.huruf.join("  ")}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 lg:p-6 bg-slate-50">
                <h3 className="font-bold text-sm lg:text-base text-slate-700 mb-3 lg:mb-4 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 lg:w-5 lg:h-5 text-purple-500" />
                  Contoh Bacaan:
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4">
                  {hukum.contoh.map((contoh, i) => (
                    <div
                      key={i}
                      className={`flex flex-col p-3 lg:p-4 rounded-xl lg:rounded-2xl border-2 bg-white border-purple-200 shadow-sm hover:shadow-md transition-shadow`}
                    >
                      <div className="flex justify-between items-start mb-3 lg:mb-4">
                        <span className="text-2xl lg:text-4xl font-arabic text-slate-800 leading-tight">
                          {contoh.arab}
                        </span>
                        <button
                          onClick={() => playArabicText(contoh.arab)}
                          className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center hover:bg-purple-200 hover:scale-110 transition-all flex-shrink-0"
                          title="Dengar Contoh"
                        >
                          <Volume2 className="w-4 h-4 lg:w-5 lg:h-5" />
                        </button>
                      </div>

                      <div className="mt-auto">
                        <div className="font-bold text-purple-700 text-sm lg:text-base">
                          {contoh.latin}
                        </div>
                        <div className="text-xs lg:text-sm text-slate-500 mt-1">
                          {contoh.keterangan}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </motion.div>
      </AnimatePresence>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Pilih Materi Tajwid"
      >
        <div className="flex flex-col gap-2">
          {MATERI_TAJWID.map((materi) => (
            <button
              key={materi.id}
              onClick={() => {
                setActiveTab(materi.id);
                setIsModalOpen(false);
              }}
              className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center gap-3 transition-colors border-2 ${
                activeTab === materi.id
                  ? `bg-purple-50 text-purple-700 border-purple-200`
                  : "bg-white text-slate-600 border-transparent hover:border-slate-100 hover:bg-slate-50"
              }`}
            >
              <span className="text-2xl font-arabic w-10 text-center">
                {materi.icon}
              </span>
              {materi.judul}
            </button>
          ))}
        </div>
      </Modal>
    </div>
  );
};
