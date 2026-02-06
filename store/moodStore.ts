import { create } from 'zustand';

type Mood = 'soft-muse' | 'dark-siren';

interface MoodStore {
    currentMood: Mood;
    setMood: (mood: Mood) => void;
    toggleMood: () => void;
}

export const useMoodStore = create<MoodStore>((set) => ({
    currentMood: 'soft-muse',
    setMood: (mood) => set({ currentMood: mood }),
    toggleMood: () =>
        set((state) => ({
            currentMood: state.currentMood === 'soft-muse' ? 'dark-siren' : 'soft-muse',
        })),
}));
