import type { FC } from "react";
import { EditAbout } from "@/widgets/profile/edit-about";
import { ProfileCard } from "@/widgets/profile/profile-card";
import { ProfileQrCodeBlock } from "@/widgets/profile/progile-qr-code-block";
import styles from "./styles.module.scss";

export const ProfilePage: FC = () => {
  return (
    <div className={styles["container"]}>
      <div className={styles["leftColumn"]}>
        <ProfileCard />
        <ProfileQrCodeBlock />
      </div>
      <EditAbout />
    </div>
  );
};
