import React, { useState } from "react";
import { HIJAIYAH, type HurufHijaiyah } from "../../constants/hijaiyah";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Modal } from "../../components/ui/Modal";
import { LatihanHijaiyah } from "../../components/hijaiyah/LatihanHijaiyah";
import { KuisHijaiyah } from "../../components/hijaiyah/KuisHijaiyah";
import { Play, Volume2, BookOpen, PenTool, Trophy, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { playArabic } from "../../utils/audio";

export const ModulHijaiyah: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"materi" | "latihan" | "kuis">(
    "materi",
  );
  const [selectedLetter, setSelectedLetter] = useState<HurufHijaiyah>(
    HIJAIYAH[0],
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const renderMateri = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <Card className="flex flex-col items-center justify-center py-12 bg-gradient-to-b from-white to-emerald-50 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedLetter.id}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.2, y: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="text-center w-full"
            >
              <div className="text-7xl lg:text-9xl text-slate-800 font-arabic mb-4 lg:mb-8 animate-bounce-slight text-emerald-600">
                {selectedLetter.huruf}
              </div>
              <h2 className="text-2xl lg:text-4xl font-black text-slate-800 mb-2 uppercase tracking-wider">
                {selectedLetter.nama}
              </h2>
              <p className="text-slate-500 font-medium mb-4">
                {selectedLetter.makhraj}
              </p>

              <div className="flex justify-center gap-4 text-2xl font-arabic text-slate-600 bg-white/60 mx-auto w-max px-6 py-3 rounded-full border-2 border-emerald-100">
                <span>{selectedLetter.varianHarakat.fathah}</span>
                <span>{selectedLetter.varianHarakat.kasrah}</span>
                <span>{selectedLetter.varianHarakat.dhammah}</span>
                <span>{selectedLetter.varianHarakat.sukun}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              size="lg"
              variant="secondary"
              icon={<Volume2 />}
              onClick={() =>
                playArabic(selectedLetter.id, selectedLetter.namaArab)
              }
              className="flex-1 lg:flex-none text-sm lg:text-base px-4 py-2"
            >
              Dengar
            </Button>
            <Button
              size="lg"
              variant="primary"
              icon={<Play />}
              onClick={() => setActiveTab("latihan")}
              className="flex-1 lg:flex-none text-sm lg:text-base px-4 py-2"
            >
              Latihan
            </Button>
          </div>
        </Card>

        <Card className="p-4 lg:p-6">
          <h3 className="font-bold text-lg mb-4 text-slate-700">
            Contoh Kata:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedLetter.contohKata.map((contoh, idx) => (
              <div
                key={idx}
                className="flex flex-col p-4 bg-emerald-50 rounded-2xl border-2 border-emerald-100"
              >
                <span className="text-3xl font-arabic text-emerald-800 text-center mb-2">
                  {contoh.arab}
                </span>
                <div className="flex justify-between text-sm text-emerald-600 font-bold border-t border-emerald-200 pt-2 mt-2">
                  <span>{contoh.latin}</span>
                  <span>{contoh.arti}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="hidden lg:block">
        <Card className="h-full bg-slate-50/50">
          <h3 className="font-bold text-xl mb-4 text-slate-800">Pilih Huruf</h3>
          <div className="grid grid-cols-4 gap-2">
            {HIJAIYAH.map((h) => (
              <button
                key={h.id}
                onClick={() => {
                  setSelectedLetter(h);
                  playArabic(h.id, h.namaArab);
                }}
                className={`aspect-square text-2xl font-arabic flex items-center justify-center rounded-xl border-b-4 transition-all ${
                  selectedLetter.id === h.id
                    ? "bg-emerald-500 text-white border-emerald-700 shadow-md transform -translate-y-1"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-emerald-50 hover:border-emerald-200"
                }`}
              >
                {h.huruf}
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );



  return (
    <div className="space-y-4 lg:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-center bg-emerald-500 text-white p-4 lg:p-6 rounded-2xl lg:rounded-3xl shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex-1">
          <h1 className="text-xl lg:text-3xl font-bold mb-1 lg:mb-2">Modul Hijaiyah</h1>
          <p className="text-emerald-100 text-xs lg:text-base line-clamp-1">
            Mari belajar membaca huruf hijaiyah!
          </p>
        </div>
        <div className="relative z-10">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-white text-emerald-600 px-3 py-2 lg:px-4 lg:py-2 rounded-xl font-bold text-sm hover:bg-emerald-50 transition-colors shadow-sm"
          >
            Pilih Huruf <ChevronDown className="w-4 h-4" />
          </button>
        </div>
        <div className="absolute right-0 top-0 -mt-10 -mr-10 text-9xl opacity-10 font-arabic">
          ا ب ت
        </div>
      </header>

      <div className="flex gap-2 bg-white p-2 rounded-xl lg:rounded-2xl shadow-sm border border-slate-100 w-full overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab("materi")}
          className={`flex-1 min-w-max px-3 py-2 rounded-lg lg:rounded-xl font-bold flex items-center justify-center gap-2 transition-colors text-sm lg:text-base ${activeTab === "materi" ? "bg-emerald-100 text-emerald-700" : "text-slate-500 hover:bg-slate-50"}`}
        >
          <BookOpen className="w-4 h-4 lg:w-5 lg:h-5" /> Materi
        </button>
        <button
          onClick={() => setActiveTab("latihan")}
          className={`flex-1 min-w-max px-3 py-2 rounded-lg lg:rounded-xl font-bold flex items-center justify-center gap-2 transition-colors text-sm lg:text-base ${activeTab === "latihan" ? "bg-emerald-100 text-emerald-700" : "text-slate-500 hover:bg-slate-50"}`}
        >
          <PenTool className="w-4 h-4 lg:w-5 lg:h-5" /> Latihan
        </button>
        <button
          onClick={() => setActiveTab("kuis")}
          className={`flex-1 min-w-max px-3 py-2 rounded-lg lg:rounded-xl font-bold flex items-center justify-center gap-2 transition-colors text-sm lg:text-base ${activeTab === "kuis" ? "bg-emerald-100 text-emerald-700" : "text-slate-500 hover:bg-slate-50"}`}
        >
          <Trophy className="w-4 h-4 lg:w-5 lg:h-5" /> Kuis
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {activeTab === "materi" && renderMateri()}
          {activeTab === "latihan" && <LatihanHijaiyah />}
          {activeTab === "kuis" && (
            <KuisHijaiyah onBack={() => setActiveTab("materi")} />
          )}
        </motion.div>
      </AnimatePresence>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Pilih Huruf Hijaiyah">
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
          {HIJAIYAH.map((h) => (
            <button
              key={h.id}
              onClick={() => {
                setSelectedLetter(h);
                playArabic(h.id, h.namaArab);
                setIsModalOpen(false);
              }}
              className={`aspect-square text-2xl md:text-3xl font-arabic flex items-center justify-center rounded-xl border-b-4 transition-all ${
                selectedLetter.id === h.id
                  ? "bg-emerald-500 text-white border-emerald-700 shadow-md transform -translate-y-1"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-emerald-50 hover:border-emerald-200"
              }`}
            >
              {h.huruf}
            </button>
          ))}
        </div>
      </Modal>
    </div>
  );
};
