import { useEffect, useRef, type FC } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

import styles from "./styles.module.scss";
import { aiChatMessagesSelector, isAiTypingSelector } from "../../model/selectors";
import { useAiChatStore } from "../../model/store";
import MessageSnippets from "../message-snippets/MessageSnippets";

const MessageList: FC = () => {
    const messages = useAiChatStore(aiChatMessagesSelector);
    const isAiTyping = useAiChatStore(isAiTypingSelector);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        ref.current?.scrollTo({
            top: ref.current.scrollHeight,
            behavior: "smooth",
        });
    }, [messages, isAiTyping]);

    if (!messages.length) {
        return <MessageSnippets />;
    }

    return (
        <div className={styles.messageList} ref={ref}>
            {messages.map((message) => (
                <div
                    key={message.id}
                    className={
                        message.type === "ai"
                            ? styles.aiMessage
                            : styles.userMessage
                    }
                >
                    <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        rehypePlugins={[rehypeHighlight]}
                    >
                        {message.value}
                    </ReactMarkdown>
                </div>
            ))}

            {isAiTyping && (
                <div className={styles.aiTypingBubble}>
                    <span className={styles.dot}></span>
                    <span className={styles.dot}></span>
                    <span className={styles.dot}></span>
                </div>
            )}
        </div>
    );
};

export default MessageList;
