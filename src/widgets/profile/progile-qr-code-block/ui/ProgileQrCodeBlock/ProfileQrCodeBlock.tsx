// отрисовка qr кода в профиле
import type { FC } from "react";
import { ProfileQrCode } from "@/entities/profile";
import { CircleUserRound, ExternalLink } from "lucide-react";
import styles from "./styles.module.scss";

export const ProfileQrCodeBlock: FC = () => {
  return (
    <section className={styles["container"]}>
      <div className={styles["header"]}>
        <CircleUserRound />
        <div className={styles.headerText}>
          <h2 className={styles.title}>Публичная визитка</h2>
          <p className={styles.subtitle}>Доступна клиентам</p>
        </div>
      </div>
      <div className={styles["qrWrapper"]}>
        <ProfileQrCode />
      </div>
      <button className={styles["showCardButton"]}>
        <ExternalLink />
        <span>Показать визитку</span>
      </button>
    </section>
  );
};
