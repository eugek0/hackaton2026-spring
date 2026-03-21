import type { FC } from "react";
import { Avatar, AvatarFallback } from "@/shared/shadcn";
import type { Profile } from "../../model/types";
import styles from "./styles.module.scss";

export interface ProfileBadgeProps {
  profile: Profile;
}

export const ProfileBadge: FC<ProfileBadgeProps> = ({ profile }) => {
  return (
    <div className={styles["container"]}>
      <Avatar>
        <AvatarFallback>{profile.email[0]?.toUpperCase()}</AvatarFallback>
      </Avatar>
      <span className={styles["email"]}>{profile.email}</span>
    </div>
  );
};
