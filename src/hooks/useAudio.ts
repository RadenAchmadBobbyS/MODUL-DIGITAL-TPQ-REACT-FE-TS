import { useCallback } from 'react';
import { playArabic as playArabicGlobal } from '../utils/audio';

export const useAudio = () => {
  const stopAudio = useCallback(() => {
    // no-op: each new Audio() instance is independent
  }, []);

  const playArabic = useCallback((text: string) => {
    playArabicGlobal(text);
  }, []);

  const playEffect = useCallback((type: 'success' | 'wrong' | 'pop') => {
    console.log(`Playing effect: ${type}`);
  }, []);

  return { playArabic, stopAudio, playEffect };
};

