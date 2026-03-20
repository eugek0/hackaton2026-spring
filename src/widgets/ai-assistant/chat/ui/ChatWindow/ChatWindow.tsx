import { type FC } from "react";
import styles from "./styles.module.scss";
import MessageInput from "@/features/ai-assistant/chat/ui/message-input/MessageInput";
import MessageList from "@/features/ai-assistant/chat/ui/message-list/MessageList";

const ChatWindow: FC = () => {

    return <div className={styles.chatWindow}>
        <MessageList />
        <MessageInput />
    </div>;
};

export default ChatWindow;
