import { create } from "zustand";
import type { ProfileEditorStore } from "./types";

export const useProfileEditor = create<ProfileEditorStore>((set) => ({
  about: "",
  setAbout: (about) => set({ about }),
}));
