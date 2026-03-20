import type { FC } from "react";
import { SNIPPETS } from "../../model/constants";
import { Button } from "@/shared/shadcn";
import styles from "./styles.module.scss";
import { useAiChatStore } from "../../model/store";
import { setSnippetSelector } from "../../model/selectors";

const MessageSnippets: FC = () => {
    const setSnippet = useAiChatStore(setSnippetSelector);
    const handleClickSnippet = (snippet: string) => {
        setSnippet(snippet);
    };
    return (
        <div className={styles.emptyState}>
            <p className={styles.emptyTitle}>Чем могу помочь?</p>
            <div className={styles["snippets-container"]}>
                {SNIPPETS.map((snip) => (
                    <Button
                        onClick={() => handleClickSnippet(snip)}
                        key={snip}
                        variant="outline"
                    >
                        {snip}
                    </Button>
                ))}
            </div>
        </div>
    );
};

export default MessageSnippets;
