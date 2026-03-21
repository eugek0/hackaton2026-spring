import type { FC } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/shadcn";
import { EditAvatar } from "@/features/profile/edit-avatar";
import { useGetProfileQuery } from "@/entities/profile";
import styles from "./styles.module.scss";

export const EditableAvatar: FC = () => {
  const { data: profile } = useGetProfileQuery();

  const fallback = profile?.email[0]?.toUpperCase() ?? "";

  return (
    <div className={styles["container"]}>
      <Avatar className={styles.avatar}>
        <AvatarImage
          src={profile?.avatarUrl ?? undefined}
          alt={profile?.email}
        />
        <AvatarFallback className={styles.fallback}>{fallback}</AvatarFallback>
      </Avatar>
      <EditAvatar className={styles["edit-avatar"]} />
    </div>
  );
};
