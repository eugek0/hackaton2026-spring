export interface CreateSessionDto {
    prompt: string;
    model: string;
}

export interface CreateSessionResponse {
    session_id: string;
}

export interface MessageInputForm {
    message: string;
}

export interface SendSessionMessageDto {
    session_id: string | null;
}

export interface SessionCommandDto {
    sessionId: string;
    cmd: "resumed" | "paused" | "cancelled";
}

export type ChatMessage = {
    id: string; // уникальный id
    type: "user" | "ai"; // кто написал
    value: string; // текст сообщения
};

export interface AiChatState {
    messages: ChatMessage[];
    isAiTyping: boolean;
    snippet: string | null;
}

export interface AiChatStoreActions {
    addMessage: (message: ChatMessage) => void;
    setIsAiTyping: (value: boolean) => void;
    setSnippet: (value: string | null) => void;
}

export interface AiChatStore extends AiChatState, AiChatStoreActions {}
