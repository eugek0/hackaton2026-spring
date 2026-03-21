import { type FC, useMemo } from "react";
import { useForm } from "react-hook-form";
import styles from "./styles.module.scss";
import { QUESTION_LIST } from "../../model/contants";
import QuestionListItem from "../question-list-item/QuestionListItem";
import { Input } from "@/shared/shadcn";
import type { QuestionSearchForm } from "../../model/types";

const QuestionList: FC = () => {
    const { register, watch } = useForm<QuestionSearchForm>({
        defaultValues: {
            search: "",
        },
    });

    const searchValue = watch("search");

    const filteredQuestions = useMemo(() => {
        if (!searchValue) return QUESTION_LIST;
        return QUESTION_LIST.filter((quest) =>
            quest.name.toLowerCase().includes(searchValue.toLowerCase()),
        );
    }, [searchValue]);

    return (
        <div className={styles.container}>
            <h1>Список вопросов</h1>

            <Input
                placeholder="Поиск вопроса"
                // icon={<LucideSearch size={16} />}
                {...register("search")}
            />

            {filteredQuestions.map((quest) => (
                <QuestionListItem
                    icon={quest.icon}
                    name={quest.name}
                    key={quest.type}
                />
            ))}
        </div>
    );
};

export default QuestionList;
