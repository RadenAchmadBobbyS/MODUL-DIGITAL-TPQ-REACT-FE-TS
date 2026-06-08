// utils/audio.ts
// Prioritas: local file → Web Speech API (jika ada Arabic voice)

const AUDIO_BASE = '/audio/hijaiyah';

import { HIJAIYAH } from '../constants/hijaiyah';

// Mapping key (lowercase) -> file name
const AUDIO_FILE_MAP: Record<string, string> = {
  'alif':     'alif',
  'ba':       'ba',
  'ta':       'ta',
  'tsa':      'tsa',
  'jim':      'jim',
  'ha_kecil': 'ha_kecil',   // ID 6: ح
  'ha_besar': 'ha_besar',   // ID 27: ه
  'kha':      'kha',
  'dal':      'dal',
  'dzal':     'dzal',
  'ra':       'ra',
  'zai':      'zai',
  'sin':      'sin',
  'syin':     'syin',
  'shad':     'shad',
  'dhad':     'dhad',
  'tha':      'tha',
  'zha':      'zha',
  'ain':      'ain',
  "'ain":     'ain',
  'ghain':    'ghain',
  'fa':       'fa',
  'qaf':      'qaf',
  'kaf':      'kaf',
  'lam':      'lam',
  'mim':      'mim',
  'nun':      'nun',
  'waw':      'waw',
  'ya':       'ya',
};

// Singleton audio instance untuk mencegah overlap
let currentAudio: HTMLAudioElement | null = null;

const stopCurrent = () => {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
};

const tryLocalFile = (key: string): Promise<boolean> => {
  return new Promise((resolve) => {
    const fileName = AUDIO_FILE_MAP[key];
    if (!fileName) return resolve(false);

    const audio = new Audio(`${AUDIO_BASE}/${fileName}.mp3`);
    currentAudio = audio;

    audio.onended = () => resolve(true);
    audio.onerror = () => resolve(false);

    audio.play()
      .then(() => console.log(`✅ Local audio: ${fileName}.mp3`))
      .catch(() => resolve(false));
  });
};

const tryWebSpeech = (text: string): Promise<boolean> => {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) return resolve(false);

    const speak = (voices: SpeechSynthesisVoice[]) => {
      const arabicVoice =
        voices.find(v => v.lang === 'ar-SA') ||
        voices.find(v => v.lang === 'ar-EG') ||
        voices.find(v => v.lang.startsWith('ar'));

      if (!arabicVoice) {
        console.warn('❌ No Arabic voice on this device');
        return resolve(false);
      }

      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ar-SA';
      utter.rate = 0.7;
      utter.voice = arabicVoice;
      console.log(`✅ Web Speech: ${arabicVoice.name}`);

      utter.onend = () => resolve(true);
      utter.onerror = () => resolve(false);
      window.speechSynthesis.speak(utter);
    };

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      speak(voices);
    } else {
      window.speechSynthesis.addEventListener(
        'voiceschanged',
        () => speak(window.speechSynthesis.getVoices()),
        { once: true }
      );
    }
  });
};

/**
 * Play audio huruf hijaiyah
 * @param hurufIdOrName - id (number) atau nama huruf (string, misal: 'Alif', 'Ba')
 * @param fallbackText - teks Arab untuk fallback Web Speech API
 */
export const playArabic = async (hurufIdOrName: string | number, fallbackText?: string): Promise<void> => {
  if (hurufIdOrName === undefined || hurufIdOrName === null) return;

  stopCurrent();

  // Resolusi id/name ke key lowercase yang seragam
  let key = '';
  if (typeof hurufIdOrName === 'number') {
    const letter = HIJAIYAH.find(h => h.id === hurufIdOrName);
    if (letter) {
      if (letter.id === 6) {
        key = 'ha_kecil';
      } else if (letter.id === 27) {
        key = 'ha_besar';
      } else {
        key = letter.nama.toLowerCase();
      }
    }
  } else {
    const norm = hurufIdOrName.toLowerCase();
    if (norm === 'ha') {
      key = 'ha_kecil'; // Default jika string ambigu
    } else if (norm === 'ha_besar') {
      key = 'ha_besar';
    } else if (norm === 'ha_kecil') {
      key = 'ha_kecil';
    } else if (norm === "'ain" || norm === 'ain') {
      key = 'ain';
    } else {
      key = norm;
    }
  }

  // 1. Coba local file dulu
  const localOk = await tryLocalFile(key);
  if (localOk) return;

  // 2. Fallback ke Web Speech jika ada Arabic voice
  if (fallbackText) {
    const wsOk = await tryWebSpeech(fallbackText);
    if (wsOk) return;
  }

  console.warn(`⚠️ Tidak ada audio untuk: ${hurufIdOrName} (key: ${key})`);
};

/**
 * Play teks Arab bebas (kalimat/frasa) via Web Speech API
 * Dipakai untuk contoh bacaan Tajwid, Doa, dll yang bukan huruf tunggal
 * @param arabText - teks Arab (misal: "مَنْ ءَامَنَ")
 */
export const playArabicText = (arabText: string): void => {
  if (!arabText) return;
  stopCurrent();

  // Coba Google TTS dulu (works di beberapa network)
  const googleUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&tl=ar&client=gtx&q=${encodeURIComponent(arabText)}`;
  const audio = new Audio(googleUrl);
  currentAudio = audio;

  audio.play()
    .then(() => console.log('✅ Google TTS playing:', arabText))
    .catch(() => {
      // Fallback ke Web Speech
      console.warn('Google TTS failed, trying Web Speech...');
      tryWebSpeech(arabText).then(ok => {
        if (!ok) console.warn('⚠️ No Arabic audio available');
      });
    });

  audio.onerror = () => {
    tryWebSpeech(arabText).then(ok => {
      if (!ok) console.warn('⚠️ No Arabic audio available');
    });
  };
};