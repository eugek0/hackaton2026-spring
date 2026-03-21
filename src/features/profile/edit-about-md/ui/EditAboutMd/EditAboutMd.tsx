import { useEffect, useRef, useState, type FC } from "react";
import MDEditor, {
  TextAreaCommandOrchestrator,
  type MDEditorProps,
} from "@uiw/react-md-editor";
import { AppWindowIcon, Code } from "lucide-react";
import { cn, Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/shadcn";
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

  const onModeChange = (mode: string) => {
    setMode(mode as TabsMode);
  };

  const onChange: MDEditorProps["onChange"] = (value) => {
    setAbout(value ?? "");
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
          <MDEditor
            className={styles["editor"]}
            value={about}
            onChange={onChange}
            preview="edit"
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
