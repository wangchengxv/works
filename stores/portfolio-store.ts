import { create } from "zustand";

import type { ProjectCategory } from "@/lib/portfolio-data";

type PortfolioState = {
  selectedCategory: ProjectCategory | "all";
  isContactOpen: boolean;
  isAudioPlaying: boolean;
  loaderVisible: boolean;
  setSelectedCategory: (category: ProjectCategory | "all") => void;
  setContactOpen: (open: boolean) => void;
  setAudioPlaying: (playing: boolean) => void;
  toggleAudio: () => void;
  dismissLoader: () => void;
};

export const usePortfolioStore = create<PortfolioState>((set) => ({
  selectedCategory: "all",
  isContactOpen: false,
  isAudioPlaying: false,
  loaderVisible: true,
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  setContactOpen: (isContactOpen) => set({ isContactOpen }),
  setAudioPlaying: (isAudioPlaying) => set({ isAudioPlaying }),
  toggleAudio: () => set((state) => ({ isAudioPlaying: !state.isAudioPlaying })),
  dismissLoader: () => set({ loaderVisible: false }),
}));
