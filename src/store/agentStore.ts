import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface AgentStore {
  messages: Message[];
  isLoading: boolean;
  isOpen: boolean;
  currentModule: string;
  addMessage: (role: 'user' | 'assistant', content: string) => void;
  setLoading: (loading: boolean) => void;
  toggleChat: () => void;
  setCurrentModule: (module: string) => void;
  clearChat: () => void;
}

export const useAgentStore = create<AgentStore>()(
  persist(
    (set) => ({
      messages: [],
      isLoading: false,
      isOpen: false,
      currentModule: 'dashboard',
      addMessage: (role, content) => set((state) => ({
        messages: [...state.messages, {
          id: Date.now().toString(),
          role,
          content,
          timestamp: new Date()
        }]
      })),
      setLoading: (loading) => set({ isLoading: loading }),
      toggleChat: () => set((state) => ({ isOpen: !state.isOpen })),
      setCurrentModule: (module) => set({ currentModule: module }),
      clearChat: () => set({ messages: [] })
    }),
    {
      name: 'tpq_chat_history',
    }
  )
);
