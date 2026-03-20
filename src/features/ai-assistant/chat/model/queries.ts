import { useRef, useState } from "react";
import { environment } from "@/shared/environment/environment";
import { useMutation } from "@tanstack/react-query";
import { createSesionMutation, sessionCommandMutation } from "./api";

export const useCreateSessionMutation = () => {
    return useMutation({
        mutationFn: createSesionMutation,
    });
};

export const useSessionCommandMutation = () => {
    return useMutation({
        mutationFn: sessionCommandMutation,
    });
};

export const useSendMessageStream = (options?: {
    onToken?: (token: string) => void;
    onDone?: () => void;
}) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<unknown>(null);

    const abortRef = useRef<AbortController | null>(null);

    const sendMessage = async (sessionId: string) => {
        setError(null);
        setIsLoading(true);

        const controller = new AbortController();
        abortRef.current = controller;

        try {
            const response = await fetch(
                `${environment.VITE_SERVER_BASE_URL}ai-assistant/stream/${sessionId}`,
                {
                    credentials: "include",
                    signal: controller.signal,
                },
            );

            if (!response.body) throw new Error("No response body");

            const reader = response.body.getReader();
            const decoder = new TextDecoder();

            let buffer = "";

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                buffer += decoder.decode(value, { stream: true });

                // разбиваем на строки
                const lines = buffer.split(/\r?\n/);

                // последняя строка может быть неполной — сохраняем
                buffer = lines.pop() || "";

                for (const line of lines) {
                    const trimmed = line.trim();
                    if (!trimmed.startsWith("data:")) continue;

                    const json = trimmed.replace(/^data:\s*/, "");

                    let payload;
                    try {
                        payload = JSON.parse(json);
                    } catch {
                        // если JSON обрезан — вернём строку в buffer
                        buffer = line + "\n" + buffer;
                        continue;
                    }

                    if (payload.type === "token") {
                        options?.onToken?.(payload.value);
                    }
                    if (payload.type === "error") {
                        setError(payload.value);
                    }

                    if (payload.type === "done") {
                        setIsLoading(false);
                        options?.onDone?.();
                    }
                }
            }
        } catch (err) {
            if (err instanceof DOMException && err.name !== "AbortError") {
                setError(err);
            }
        } finally {
            setIsLoading(false);
        }
    };

    const cancel = () => {
        setIsLoading(false)
        options?.onDone?.()
        abortRef.current?.abort();
    };

    return {
        sendMessage,
        cancel,
        isLoading,
        error,
    };
};
