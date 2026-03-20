import type { FC, RefObject } from "react";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  Spinner,
} from "@/shared/shadcn";
import styles from "./styles.module.scss";

export interface EmailOtpProps {
  onComplete: (value: string) => void;
  onChange: (value: string) => void;
  disabled?: boolean;
  value: string;
  loading?: boolean;
  error?: boolean;
  ref: RefObject<HTMLInputElement | null>;
}

export const EmailOtp: FC<EmailOtpProps> = ({ loading, error, ...props }) => {
  return (
    <div className={styles["container"]}>
      <InputOTP
        containerClassName={styles["otp"]}
        pattern={REGEXP_ONLY_DIGITS}
        maxLength={6}
        {...props}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} aria-invalid={error} />
        </InputOTPGroup>
        <InputOTPGroup>
          <InputOTPSlot index={1} aria-invalid={error} />
        </InputOTPGroup>
        <InputOTPGroup>
          <InputOTPSlot index={2} aria-invalid={error} />
        </InputOTPGroup>
        <InputOTPGroup>
          <InputOTPSlot index={3} aria-invalid={error} />
        </InputOTPGroup>
        <InputOTPGroup>
          <InputOTPSlot index={4} aria-invalid={error} />
        </InputOTPGroup>
        <InputOTPGroup>
          <InputOTPSlot index={5} aria-invalid={error} />
        </InputOTPGroup>
      </InputOTP>
      {loading && (
        <div className={styles["loader"]}>
          <Spinner />
          <span>Проверка кода</span>
        </div>
      )}
    </div>
  );
};
