import { useEffect, type FC } from "react";
import styles from "./styles.module.scss";
import { Button, Textarea } from "@/shared/shadcn";
import { ArrowUp } from "lucide-react";
import {
    useCreateSessionMutation,
    useSendMessageStream,
    // useSessionCommandMutation,
} from "../../model/queries";
import { useForm } from "react-hook-form";
import type { MessageInputForm } from "../../model/types";
import { useAiChatTokenHandler } from "../../model/hooks";
import { useAiChatStore } from "../../model/store";
import {
    aiChatAddMessageSelector,
    setIsAiTypingSelector,
    setSnippetSelector,
    snippetSelector,
} from "../../model/selectors";

const MessageInput: FC = () => {
    // const [currentSession, setCurrentSession] = useState<string | null>(null);
    const { register, watch, handleSubmit, reset, setValue } =
        useForm<MessageInputForm>({
            mode: "onChange",
        });
    const message = watch("message");

    const { mutateAsync: createSessionMutateAsync, isPending } =
        useCreateSessionMutation();
    const { onToken } = useAiChatTokenHandler();
    // const { mutateAsync: sessionComandMutateAsync } =
    //     useSessionCommandMutation();

    const addMessage = useAiChatStore(aiChatAddMessageSelector);
    const setIsAiTyping = useAiChatStore(setIsAiTypingSelector);

    const snippet = useAiChatStore(snippetSelector);
    const setSnippet = useAiChatStore(setSnippetSelector);

    const handleGetToken = (token: string) => {
        setIsAiTyping(true);
        onToken(token);
    };

    const { sendMessage, isLoading, cancel } = useSendMessageStream({
        onToken: handleGetToken,
        onDone: () => setIsAiTyping(false),
    });

    const isSending = isPending || isLoading;
    const isSendButtonDisabled = !message && !isSending;

    const onSubmit = async (data: MessageInputForm) => {
        if (isSending) {
            cancel();
            return;
        }
        const response = await createSessionMutateAsync({
            prompt: data.message,
            model: "deepseek-ai/DeepSeek-V3.2",
        });
        const sessionId = response.data?.session_id;
        if (sessionId) {
            sendMessage(sessionId);
            addMessage({
                id: crypto.randomUUID(),
                type: "user",
                value: data.message,
            });
            setIsAiTyping(true);
            // setCurrentSession(sessionId);
        }
        reset();
    };

    useEffect(() => {
        if (snippet) {
            setValue("message", message ? `${message} ${snippet}` : snippet);
            setSnippet(null);
        }
    }, [snippet]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (isSending) return;
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(onSubmit)();
        }
    };

    return (
        <form
            className={styles.messageInputForm}
            onSubmit={handleSubmit(onSubmit)}
        >
            <div className={styles.textareaWrapper}>
                <Textarea
                    placeholder="Введите сообщение..."
                    className={styles.textarea}
                    {...register("message")}
                    onKeyDown={handleKeyDown}
                />

                <Button
                    type="submit"
                    size="icon-sm"
                    disabled={isSendButtonDisabled}
                    className={styles.sendButton}
                >
                    {isSending ? (
                        <div className={styles.waitingSquare} />
                    ) : (
                        <ArrowUp />
                    )}
                </Button>
            </div>
        </form>
    );
};

export default MessageInput;
