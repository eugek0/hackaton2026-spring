import type { ChatMessage, AiChatState, AiChatStore } from "./types";
import { create, type StateCreator } from "zustand";

const initalState: AiChatState = {
    messages: [],
    isAiTyping: false,
    snippet: null,
};

const AiChatStore: StateCreator<AiChatStore> = (set) => ({
    ...initalState,
    addMessage: (message: ChatMessage) =>
        set((state) => ({ messages: [...state.messages, message] })),
    setIsAiTyping: (value) => set(({ isAiTyping: value })),
    setSnippet: (value) => set({ snippet: value }),
});

export const useAiChatStore = create<AiChatStore>()(AiChatStore);
