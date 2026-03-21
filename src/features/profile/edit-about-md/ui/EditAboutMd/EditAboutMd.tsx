import {
  useEffect,
  useRef,
  type ChangeEventHandler,
  type FC,
  type KeyboardEventHandler,
} from "react";
import {
  handleKeyDown,
  shortcuts,
  TextAreaCommandOrchestrator,
  getCommands,
} from "@uiw/react-md-editor";
import { AppWindowIcon, Code } from "lucide-react";
import {
  cn,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
} from "@/shared/shadcn";
import { useProfileEditor } from "@/entities/profile";
import styles from "./styles.module.scss";
import { MarkdownPreview } from "@/shared/ui";
import type { EditAboutMdProps } from "./types";

export const EditAboutMd: FC<EditAboutMdProps> = ({ className }) => {
  const about = useProfileEditor((store) => store.about);
  const setAbout = useProfileEditor((store) => store.setAbout);

  const textareaRef = useRef(null);
  const orchestratorRef = useRef<TextAreaCommandOrchestrator>(null);

  useEffect(() => {
    if (textareaRef.current) {
      orchestratorRef.current = new TextAreaCommandOrchestrator(
        textareaRef.current,
      );
    }
  }, []);

  const onKeyDown: KeyboardEventHandler<HTMLTextAreaElement> = (event) => {
    handleKeyDown(event, 2, false);

    if (orchestratorRef.current) {
      shortcuts(event, getCommands(), orchestratorRef.current);
    }
  };

  const onChange: ChangeEventHandler<HTMLTextAreaElement> = (event) => {
    setAbout(event.target.value);
  };

  return (
    <div className={className}>
      <Tabs className={styles["tabs"]} defaultValue="editor">
        <TabsList>
          <TabsTrigger value="editor">
            <Code />
            Редактор
          </TabsTrigger>
          <TabsTrigger value="preview">
            <AppWindowIcon />
            Просмотр
          </TabsTrigger>
        </TabsList>
        <TabsContent className={styles["tab-content"]} value="editor">
          <Textarea
            className={styles["editor"]}
            ref={textareaRef}
            value={about}
            onChange={onChange}
            onKeyDown={onKeyDown}
          />
        </TabsContent>
        <TabsContent
          className={cn(styles["tab-content"], styles["preview"])}
          value="preview"
        >
          <MarkdownPreview source={about} />
        </TabsContent>
      </Tabs>
    </div>
  );
};
