import type { FC } from "react";
import styles from "./styles.module.scss";
import { Eye, Send, SlidersHorizontal } from "lucide-react";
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
import { selectedQuestionSelector } from "../../model/selector";
import { QUESTION_WITH_OPTIONS } from "../../model/contants";

const QuestionSettings: FC = () => {
    const selectedQuestion = useQuestionStore(selectedQuestionSelector);
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.buttons}>
                    <Button icon={<Eye />} variant="secondary">
                        Предосмотр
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
                        ) && (
                            <TabsTrigger value="metriks">
                                Метрики
                            </TabsTrigger>
                        )}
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
