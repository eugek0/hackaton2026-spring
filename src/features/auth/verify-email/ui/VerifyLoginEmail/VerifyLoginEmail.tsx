import { useEffect, useRef, useState, type FC } from "react";
import { isAxiosError } from "axios";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { useVerifyLoginEmailMutation } from "../../model/queries";
import { EmailOtp } from "../EmailOtp/EmailOtp";

export interface VerifyLoginEmailProps {
  activation: string;
}

export const VerifyLoginEmail: FC<VerifyLoginEmailProps> = ({ activation }) => {
  const [code, setCode] = useState<string>("");

  const ref = useRef<HTMLInputElement>(null);

  const query = useQueryClient();

  const { mutateAsync, isPending, isError, reset } =
    useVerifyLoginEmailMutation();

  const onChange = (value: string) => {
    setCode(value);
    reset();
  };

  const onSubmit = async (code: string) => {
    try {
      await mutateAsync({ loginToken: activation, otp: +code });
      query.invalidateQueries({ queryKey: ["profile"] });
    } catch (error) {
      if (!isAxiosError(error) || error.status !== 400) throw error;
      toast.error(error.response?.data.message, {
        className: "error-sonner",
        position: "top-center",
      });
      setCode("");
    }
  };

  useEffect(() => {
    if (!isPending) {
      ref.current?.focus();
    }
  }, [isPending]);

  return (
    <EmailOtp
      onChange={onChange}
      onComplete={onSubmit}
      value={code}
      ref={ref}
      loading={isPending}
      disabled={isPending}
      error={isError}
    />
  );
};
