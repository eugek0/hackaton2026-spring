import { useState, type FC } from "react";
import {
    useCheckGuestLinkQuery,
    useRegisterGuestMutation,
    useStartTestMutation,
} from "@/features/auth-user/model/queries";
import styles from "./styles.module.scss";
import { ArrowRight } from "lucide-react";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    Button,
    Checkbox,
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
    Input,
    Label,
} from "@/shared/shadcn";
import { AUTH_USER_INITIAL_VALUES } from "@/features/auth-user/model/constants";
import {
    AuthUserFormSchema,
    type AuthUserFormValues,
} from "@/features/auth-user/model/schemas";
import { useNavigate } from "@tanstack/react-router";

export interface AuthUserPageProps {
    token: string;
}

export const AuthUserPage: FC<AuthUserPageProps> = ({ token }) => {
    const mockMode = false;

    const { data, isLoading, isError } = useCheckGuestLinkQuery(token);

    const { mutateAsync: registerGuest, isPending: isRegisterPending } =
        useRegisterGuestMutation();

    const { mutateAsync: startTest, isPending: isStartPending } =
        useStartTestMutation();

    const [isAlreadyPassedAfterRegister, setIsAlreadyPassedAfterRegister] =
        useState(false);

    const [alreadyPassedMessage, setAlreadyPassedMessage] = useState(
        "Повторное прохождение для этой ссылки недоступно.",
    );

    const mockedData = {
        TestID: "4e508f0e-c286-46a4-80e5-6e4383a8e6dd",
        GuestFound: true,
        GuestID: "mock-guest-id",
        CanRegister: false,
        CanStart: true,
        AlreadyPassed: false,
        HasActiveAttempt: false,
        Message: "guest can start",
    };

    const currentData = mockMode ? mockedData : data;

    const {
        register,
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<AuthUserFormValues>({
        resolver: zodResolver(AuthUserFormSchema),
        defaultValues: AUTH_USER_INITIAL_VALUES,
    });

    const navigate = useNavigate();

    const handleStartTest = async (testId: string) => {
        if (mockMode) {
            navigate({
                to: "/attempt/$attemptId",
                params: { attemptId: "mock-attempt-id" },
            });
            return;
        }

        const startResponse = await startTest({
            test_id: testId,
        });
        localStorage.setItem("testId", testId);

        const attemptId = startResponse.data?.AttemptID;

        if (!attemptId) {
            return;
        }

        navigate({
            to: "/attempt/$attemptId",
            params: { attemptId },
        });
    };

    const onSubmit: SubmitHandler<AuthUserFormValues> = async (values) => {
        const payload = {
            token,
            name: values.name,
            surname: values.surname,
            patronymic: values.patronymic,
            phone_number: values.phone_number,
            email: values.email,
        };

        if (mockMode) {
            console.log("mock register payload:", payload);
            await handleStartTest(mockedData.TestID);
            return;
        }

        const registerResponse = await registerGuest(payload);

        if (!registerResponse.data?.CanStart) {
            setAlreadyPassedMessage(
                registerResponse.data?.Message ||
                    "Повторное прохождение для этой ссылки недоступно.",
            );
            setIsAlreadyPassedAfterRegister(true);
            return;
        }

        await handleStartTest(registerResponse.data.TestID);
    };

    if (!mockMode && isLoading) {
        return <div>Loading...</div>;
    }

    if (!mockMode && (isError || !data)) {
        return <div>Ссылка недействительна</div>;
    }

    if (!currentData) {
        return <div>Ссылка недействительна</div>;
    }

    if (currentData.AlreadyPassed || isAlreadyPassedAfterRegister) {
        return (
            <div className={styles.page}>
                <div className={styles.card}>
                    <h1 className={styles.title}>Тест уже пройден</h1>
                    <p className={styles.description}>{alreadyPassedMessage}</p>
                </div>
            </div>
        );
    }

    if (currentData.HasActiveAttempt) {
        return (
            <div className={styles.page}>
                <div className={styles.card}>
                    <h1 className={styles.title}>Тест доступен</h1>
                    <p className={styles.description}>
                        У вас есть незавершенная попытка. Вы можете снова
                        перейти к тесту.
                    </p>
                    <Button
                        className={styles.submitButton}
                        type="button"
                        loading={isStartPending}
                        onClick={() => handleStartTest(currentData.TestID)}
                    >
                        Перейти к тесту
                        <ArrowRight className={styles.submitIcon} />
                    </Button>
                </div>
            </div>
        );
    }

    if (!currentData.CanRegister && currentData.CanStart) {
        return (
            <div className={styles.page}>
                <div className={styles.card}>
                    <h1 className={styles.title}>Доступ к тесту открыт</h1>
                    <p className={styles.description}>{currentData.Message}</p>
                    <Button
                        className={styles.submitButton}
                        type="button"
                        loading={isStartPending}
                        onClick={() => handleStartTest(currentData.TestID)}
                    >
                        Начать тестирование
                        <ArrowRight className={styles.submitIcon} />
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <div className={styles.card}>
                <div className={styles.header}>
                    <h1 className={styles.title}>Заполнение анкеты</h1>
                    <p className={styles.description}>
                        Перед началом тестирования укажите ваши контактные
                        данные. Они необходимы для формирования персонального
                        отчета и отправки результатов.
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <FieldGroup className={styles.form}>
                        <Field
                            className={styles.fieldFull}
                            data-invalid={!!errors.surname}
                        >
                            <FieldLabel
                                className={styles.label}
                                htmlFor="surname"
                            >
                                Фамилия{" "}
                                <span className={styles.required}>*</span>
                            </FieldLabel>
                            <Input
                                {...register("surname")}
                                id="surname"
                                placeholder="Смирнов"
                                className={styles.input}
                            />
                            <FieldError errors={[errors.surname]} />
                        </Field>

                        <Field
                            className={styles.field}
                            data-invalid={!!errors.name}
                        >
                            <FieldLabel className={styles.label} htmlFor="name">
                                Имя <span className={styles.required}>*</span>
                            </FieldLabel>
                            <Input
                                {...register("name")}
                                id="name"
                                placeholder="Алексей"
                                className={styles.input}
                            />
                            <FieldError errors={[errors.name]} />
                        </Field>

                        <Field
                            className={styles.field}
                            data-invalid={!!errors.patronymic}
                        >
                            <FieldLabel
                                className={styles.label}
                                htmlFor="patronymic"
                            >
                                Отчество{" "}
                                <span className={styles.required}>*</span>
                            </FieldLabel>
                            <Input
                                {...register("patronymic")}
                                id="patronymic"
                                placeholder="Иванович"
                                className={styles.input}
                            />
                            <FieldError errors={[errors.patronymic]} />
                        </Field>

                        <Field
                            className={styles.field}
                            data-invalid={!!errors.phone_number}
                        >
                            <FieldLabel
                                className={styles.label}
                                htmlFor="phone_number"
                            >
                                Телефон{" "}
                                <span className={styles.required}>*</span>
                            </FieldLabel>
                            <Input
                                {...register("phone_number")}
                                id="phone_number"
                                placeholder="+79991234567"
                                className={styles.input}
                            />
                            <FieldError errors={[errors.phone_number]} />
                        </Field>

                        <Field
                            className={styles.field}
                            data-invalid={!!errors.email}
                        >
                            <FieldLabel
                                className={styles.label}
                                htmlFor="email"
                            >
                                Email <span className={styles.required}>*</span>
                            </FieldLabel>
                            <Input
                                {...register("email")}
                                id="email"
                                placeholder="alexey@example.com"
                                className={styles.input}
                            />
                            <FieldError errors={[errors.email]} />
                        </Field>
                    </FieldGroup>

                    <Field
                        className={styles.agreementField}
                        data-invalid={!!errors.agreement}
                    >
                        <Controller
                            name="agreement"
                            control={control}
                            render={({ field }) => (
                                <div className={styles.agreement}>
                                    <Checkbox
                                        id="agreement"
                                        checked={Boolean(field.value)}
                                        onCheckedChange={(checked) =>
                                            field.onChange(Boolean(checked))
                                        }
                                        className={styles.checkbox}
                                    />
                                    <Label
                                        htmlFor="agreement"
                                        className={styles.agreementText}
                                    >
                                        Я даю согласие на{" "}
                                        <span className={styles.link}>
                                            обработку персональных данных
                                        </span>{" "}
                                        и принимаю{" "}
                                        <span className={styles.link}>
                                            условия использования сервиса
                                        </span>
                                    </Label>
                                </div>
                            )}
                        />
                        <FieldError errors={[errors.agreement]} />
                    </Field>

                    <Button
                        className={styles.submitButton}
                        type="submit"
                        loading={isRegisterPending || isStartPending}
                    >
                        Перейти к тестированию
                        <ArrowRight className={styles.submitIcon} />
                    </Button>
                </form>
            </div>
        </div>
    );
};
