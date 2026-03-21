import type { FC } from "react";
import { EditAbout } from "@/widgets/profile/edit-about";
import { ProfileCard } from "@/widgets/profile/profile-card";
import styles from "./styles.module.scss";

export const ProfilePage: FC = () => {
  return (
    <div className={styles["container"]}>
      <ProfileCard />
      <EditAbout />
    </div>
  );
};
