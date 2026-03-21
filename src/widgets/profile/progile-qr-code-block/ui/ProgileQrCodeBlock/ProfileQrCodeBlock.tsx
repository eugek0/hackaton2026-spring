// отрисовка qr кода в профиле
import type { FC } from "react";
import { ProfileQrCode } from "@/entities/profile";
import { CircleUserRound } from "lucide-react";
import styles from "./styles.module.scss";

export const ProfileQrCodeBlock: FC = () => {
  return (
    <section className={styles["container"]}>
      <div className={styles["header"]}>
        <div className={styles.iconWrapper}>
          <CircleUserRound className={styles.icon} />
        </div>
        <div className={styles.headerText}>
          <h2 className={styles.title}>Публичная визитка</h2>
          <p className={styles.subtitle}>Доступна клиентам</p>
        </div>
      </div>
      <div className={styles["qrWrapper"]}>
        <ProfileQrCode />
      </div>
    </section>
  );
};
