import {
  useEffect,
  useRef,
  type ChangeEventHandler,
  type FC,
  type KeyboardEventHandler,
} from "react";
import MDEditor, {
  handleKeyDown,
  shortcuts,
  TextAreaCommandOrchestrator,
  getCommands,
} from "@uiw/react-md-editor";
import { AppWindowIcon, Code } from "lucide-react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
} from "@/shared/shadcn";
import { useProfileEditor } from "@/entities/profile";

export const EditAboutMd: FC = () => {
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
    <div>
      <Tabs defaultValue="editor">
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
        <TabsContent value="editor">
          <Textarea
            ref={textareaRef}
            value={about}
            onChange={onChange}
            onKeyDown={onKeyDown}
            style={{ width: "100%", height: 200, padding: 10 }}
          />
        </TabsContent>
        <TabsContent value="preview">
          <MDEditor.Markdown
            source={about}
            style={{ whiteSpace: "pre-wrap" }}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};
