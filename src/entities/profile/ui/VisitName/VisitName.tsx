import type { FC } from "react";
import type { Profile } from "@/entities/profile/model/types";
import styles from "./styles.module.scss";

export interface VisitNameProps {
  profile: Profile;
}

export const VisitName: FC<VisitNameProps> = ({ profile }) => {
  const fullName = [profile.firstName, profile.lastName, profile.middleName]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={styles.container}>
      <div className={styles.avatarWrapper}>
        {profile.avatarUrl ? (
          <img
            className={styles.avatar}
            src={profile.avatarUrl}
            alt={fullName}
          />
        ) : (
          <div className={styles.avatarFallback}>
            {profile.firstName?.[0] ?? "?"}
          </div>
        )}
      </div>

      <h1 className={styles.name}>{fullName}</h1>
    </div>
  );
};
