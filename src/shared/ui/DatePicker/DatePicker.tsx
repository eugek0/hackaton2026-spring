import { useEffect, useState, type FC } from "react";
import { CalendarIcon, X } from "lucide-react";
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
    const [date, setDate] = useState<Date | null>();

    const triggerChange = (value?: Date) => {
        setDate(value);
        if (question) {
            onChange?.({ target: { value } }, question) as any;
            return
        }
        onChange?.(value);
    };

  const onClear = () => {
    triggerChange(undefined);
  };

    useEffect(() => {
        setDate(value);
    }, [value]);

    return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        width: "100%",
        gap: 10,
      }}
    >
          <Popover>
              <PopoverTrigger asChild>
                  <Button
                      variant="outline"
                      data-empty={!date}
                      className="w-[280px] justify-start text-left font-normal data-[empty=true]:text-muted-foreground"
            style={{ flex: 1 }}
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
           
                    selected={date ?? undefined}
           
                    onSelect={triggerChange}
         
                />
              </PopoverContent>
          </Popover>
      <Button onClick={onClear} icon={<X />} size="sm" variant="ghost" />
    </div>
    );
};
