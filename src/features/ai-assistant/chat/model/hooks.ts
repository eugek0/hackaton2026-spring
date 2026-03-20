import { useAiChatStore } from "./store";

export const useAiChatTokenHandler = () => { // получаем метод setState
    const onToken = (token: string) => {
        useAiChatStore.setState((state) => {
            const last = state.messages[state.messages.length - 1];

            if (last?.type === "ai") {
                // дописываем токен к последнему сообщению AI
                return {
                    messages: [
                        ...state.messages.slice(0, -1),
                        { ...last, value: last.value + token },
                    ],
                };
            } else {
                // создаём новое сообщение AI
                return {
                    messages: [
                        ...state.messages,
                        { id: crypto.randomUUID(), type: "ai", value: token },
                    ],
                };
            }
        });
    };

    return { onToken };
};