import type { FC } from "react";
import styles from "./styles.module.scss";
import { Save, Send, SlidersHorizontal } from "lucide-react";
import {
    Button,
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/shared/shadcn";
import PropertiesSettings from "./PropertiesSettings/PropertiesSettings";
import MetriksSettings from "./MetriksSettings/MetriksSettings";
import { useQuestionStore } from "../../model/store";
import {
    questionListSelector,
    selectedQuestionSelector,
    testTitleSelector,
} from "../../model/selector";
import { QUESTION_WITH_OPTIONS } from "../../model/contants";
import { useSaveTestMutation } from "@/entities/test/model/queries";

const QuestionSettings: FC = () => {
    const selectedQuestion = useQuestionStore(selectedQuestionSelector);
    const questionList = useQuestionStore(questionListSelector);
    const { mutateAsync, isPending } = useSaveTestMutation();
    const testTitle = useQuestionStore(testTitleSelector);

    const handleSaveTest = () => {
        mutateAsync({ questions: questionList, status: "draft", title: testTitle ?? "" });
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.buttons}>
                    <Button
                        onClick={handleSaveTest}
                        loading={isPending}
                        icon={<Save />}
                        variant="secondary"
                    >
                        Сохранить
                    </Button>
                    <Button icon={<Send />}>Опубликовать</Button>
                </div>
                <h1 className={styles.title}>
                    <SlidersHorizontal />
                    Настройки блока
                </h1>
            </div>
            <Tabs defaultValue="properties">
                <TabsList variant="line">
                    <TabsTrigger value="properties">Свойства</TabsTrigger>
                    {selectedQuestion &&
                        QUESTION_WITH_OPTIONS.includes(
                            selectedQuestion?.type,
                        ) && <TabsTrigger value="metriks">Метрики</TabsTrigger>}
                </TabsList>
                <TabsContent value="properties">
                    <PropertiesSettings />
                </TabsContent>
                <TabsContent value="metriks">
                    <MetriksSettings />
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default QuestionSettings;
