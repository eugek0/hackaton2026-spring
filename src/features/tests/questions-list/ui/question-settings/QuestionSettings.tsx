import { useEffect, type FC } from "react";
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
    setQuestionListSelector,
    setTestTitleSelector,
    testTitleSelector,
} from "../../model/selector";
import { QUESTION_WITH_OPTIONS } from "../../model/contants";
import {
    useGetTokenMutation,
    useSaveTestMutation,
} from "@/entities/test/model/queries";
import { useParams } from "@tanstack/react-router";
import { useGetTestMethodQuery } from "@/features/tests/get-prof-report/model/queries";

const QuestionSettings: FC = () => {
    const selectedQuestion = useQuestionStore(selectedQuestionSelector);
    const questionList = useQuestionStore(questionListSelector);
    const { mutateAsync, isPending } = useSaveTestMutation();
    const testTitle = useQuestionStore(testTitleSelector);
    const { testId } = useParams({
        from: "/_protected/_sidebar/tests/create/$testId",
    });
    const { data } = useGetTestMethodQuery(testId);
    const setTestTitle = useQuestionStore(setTestTitleSelector);
    const setQuestionList = useQuestionStore(setQuestionListSelector);
    const { mutateAsync: publishMutate, isPending: isPublishPending } =
        useGetTokenMutation();

    const handleSaveTest = async () => {
        await mutateAsync({
            questions: questionList,
            status: "draft",
            title: testTitle ?? "",
            test_id: testId,
        });
    };

    useEffect(() => {
        if (data) {
            setQuestionList(data.questions);
            setTestTitle(data.title);
        } else {
            setTestTitle("");
            setQuestionList([]);
        }
    }, [data]);

    const handlePublish = async () => {
        await mutateAsync({
            questions: questionList,
            status: "published",
            title: testTitle ?? "",
            test_id: testId,
        });
        await publishMutate(testId);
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
                    <Button
                        icon={<Send />}
                        onClick={handlePublish}
                        loading={isPublishPending}
                    >
                        Опубликовать
                    </Button>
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
