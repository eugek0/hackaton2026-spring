import type { FC } from "react";
import { EditAbout } from "@/widgets/profile/edit-about";
import { EditableAvatar } from "@/widgets/profile/editable-avatar";
import styles from "./styles.module.scss";

export const ProfilePage: FC = () => {
  return (
    <div className={styles['container']}>
      <EditableAvatar />
      <EditAbout />
    </div>
  );
};
