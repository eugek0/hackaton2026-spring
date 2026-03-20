import type { AiChatStore } from "./types";

export const aiChatSelector = (state: AiChatStore) => state;
export const aiChatMessagesSelector = (state: AiChatStore) => state.messages;
export const aiChatAddMessageSelector = (state: AiChatStore) =>
    state.addMessage;
export const isAiTypingSelector = (state: AiChatStore) => state.isAiTyping
export const setIsAiTypingSelector = (state: AiChatStore) =>
    state.setIsAiTyping;
export const snippetSelector = (state: AiChatStore) => state.snippet;
export const setSnippetSelector = (state: AiChatStore) => state.setSnippet;
