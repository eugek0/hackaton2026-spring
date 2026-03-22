import { useEffect, useState, type FC } from "react";
import { CalendarIcon } from "lucide-react";
import dayjs from "dayjs";
import {
    Button,
    Calendar,
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/shared/shadcn";
import type { DatePickerProps } from "./types";

export const DatePicker: FC<DatePickerProps> = ({
    value,
    onChange,
    question,
}) => {
    const [date, setDate] = useState<Date>();

    const triggerChange = (value?: Date) => {
        setDate(value);
        if (question) {
            onChange?.({ target: { value } }, question) as any;
            return
        }
        onChange?.(value);
    };

    useEffect(() => {
        setDate(value);
    }, [value]);

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    data-empty={!date}
                    className="w-[280px] justify-start text-left font-normal data-[empty=true]:text-muted-foreground"
                >
                    <CalendarIcon />
                    {date ? (
                        dayjs(date, "PPP").format("DD.MM.YYYY")
                    ) : (
                        <span>Выберите дату</span>
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={triggerChange}
                />
            </PopoverContent>
        </Popover>
    );
};
