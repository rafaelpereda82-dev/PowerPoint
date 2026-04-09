import { create } from "zustand";

export const usePresentationStore = create((set) => ({
  presentation: null,
  selectedSlide: null,

  setPresentation: (data) => set({ presentation: data }),
  selectSlide: (slide) => set({ selectedSlide: slide }),
}));
