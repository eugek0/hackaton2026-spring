import { type FC, useState } from "react";
import ChatWindow from "../ChatWindow/ChatWindow";
import styles from "./styles.module.scss";
import { Button } from "@/shared/shadcn";
import { MessageCircleMore } from "lucide-react";

import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/shared/shadcn/components/ui/dialog";

import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/shared/shadcn/components/ui/tooltip";

const ChatButton: FC = () => {
    const [open, setOpen] = useState(false);

    return (
        <div className={styles.chatButtonWrapper}>
            <Dialog open={open} onOpenChange={setOpen}>
                <Tooltip>
                    <DialogTrigger asChild>
                        <TooltipTrigger asChild>
                            <Button
                                type="button"
                                className={styles.chatButton}
                                variant="outline"
                            >
                                <MessageCircleMore />
                            </Button>
                        </TooltipTrigger>
                    </DialogTrigger>

                    <TooltipContent>
                        <p>AI-ассистент</p>
                    </TooltipContent>
                </Tooltip>

                <DialogContent className={styles.dialogContent}>
                    <DialogHeader className={styles.dialogHeader}>
                        <DialogTitle>AI-ассистент</DialogTitle>
                    </DialogHeader>

                    <ChatWindow />
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default ChatButton;