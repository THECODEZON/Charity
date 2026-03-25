import { create } from "zustand";

export interface Score {
  _id: string; // MongoDB _id
  value: number;
  date: string;
}

export interface Charity {
  _id: string; // MongoDB _id
  name: string;
  description: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
  isSubscribed: boolean;
  winnings: number;
  selectedCharityId?: Charity | null; // Populated by Mongoose
}

interface AppState {
  user: User | null;
  scores: Score[];
  selectedCharity: Charity | null;
  
  setUser: (user: User | null) => void;
  initializeUser: () => Promise<void>;
  
  setSubscribed: (val: boolean) => Promise<void>;
  addScore: (scoreValue: number, imageBase64: string) => Promise<{ success: boolean; error?: string }>;
  setSelectedCharity: (charity: Charity | null) => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: null,
  scores: [],
  selectedCharity: null,

  setUser: (user) => {
    set({ 
      user, 
      selectedCharity: user?.selectedCharityId || null 
    });
  },

  initializeUser: async () => {
    try {
      const res = await fetch(`/api/user`);
      if (res.ok) {
        const data = await res.json();
        set({ 
          user: data.user, 
          scores: data.scores,
          selectedCharity: data.user?.selectedCharityId || null,
        });
      } else {
        set({ user: null, scores: [], selectedCharity: null });
      }
    } catch (err) {
      console.error("Failed to fetch user data", err);
      set({ user: null });
    }
  },

  setSubscribed: async (isSubscribed) => {
    const { user } = get();
    if (!user) return;
    
    // Optimistic update
    set((state) => ({
      user: state.user ? { ...state.user, isSubscribed } : null,
    }));
    
    // Backend sync
    await fetch("/api/user/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isSubscribed })
    });
  },

  addScore: async (scoreValue, imageBase64) => {
    const { user } = get();
    if (!user) return { success: false, error: "Not logged in" };
    
    try {
      const res = await fetch("/api/scores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ value: scoreValue, image: imageBase64 })
      });
      if (res.ok) {
        const updatedScores = await res.json();
        set({ scores: updatedScores });
        return { success: true };
      } else {
        const data = await res.json();
        return { success: false, error: data.error };
      }
    } catch (err) {
      console.error("Failed to add score", err);
      return { success: false, error: "Network error occurred." };
    }
  },

  setSelectedCharity: async (charity) => {
    const { user } = get();
    if (!user) return;
    
    // Optimistic
    set({ selectedCharity: charity });
    
    // Backend sync
    await fetch("/api/user/charity", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ charityId: charity?._id || null })
    });
  },
}));

