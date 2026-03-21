import {
  useEffect,
  useRef,
  useState,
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
import { useGetProfileQuery, useProfileEditor } from "@/entities/profile";
import styles from "./styles.module.scss";
import { MarkdownPreview } from "@/shared/ui";
import type { EditAboutMdProps } from "./types";
import { EditUserInfoByUser } from "@/features/profile/edit-user-info-by-user";

export type TabsMode = "preview" | "editor";

export const EditAboutMd: FC<EditAboutMdProps> = ({ className }) => {
  const { data: profile } = useGetProfileQuery();

  const [mode, setMode] = useState<TabsMode>(
    profile?.about ? "preview" : "editor",
  );

  const about = useProfileEditor((store) => store.about);
  const setAbout = useProfileEditor((store) => store.setAbout);

  const textareaRef = useRef(null);
  const orchestratorRef = useRef<TextAreaCommandOrchestrator>(null);

  const onKeyDown: KeyboardEventHandler<HTMLTextAreaElement> = (event) => {
    handleKeyDown(event, 2, false);

    if (orchestratorRef.current) {
      shortcuts(event, getCommands(), orchestratorRef.current);
    }
  };

  const onModeChange = (mode: string) => {
    setMode(mode as TabsMode);
  };

  const onChange: ChangeEventHandler<HTMLTextAreaElement> = (event) => {
    setAbout(event.target.value);
  };

  useEffect(() => {
    setAbout(profile?.about ?? "");
  }, [profile, setAbout]);

  useEffect(() => {
    if (textareaRef.current) {
      orchestratorRef.current = new TextAreaCommandOrchestrator(
        textareaRef.current,
      );
    }
  }, []);

  return (
    <div className={className}>
      <Tabs
        className={styles["tabs"]}
        onValueChange={onModeChange}
        value={mode}
      >
        <div className={styles["tabs-list"]}>
          <TabsList>
            <TabsTrigger value="preview">
              <AppWindowIcon />
              Просмотр
            </TabsTrigger>
            <TabsTrigger value="editor">
              <Code />
              Редактор
            </TabsTrigger>
          </TabsList>
          {mode === "editor" && <EditUserInfoByUser />}
        </div>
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
