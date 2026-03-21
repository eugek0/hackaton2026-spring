import type { FC } from "react";
import type { Profile } from "@/entities/profile/model/types";
import styles from "./styles.module.scss";
import { MarkdownPreview } from "@/shared/ui/MarkdownPreview/MarkdownPreview";

export interface VisitAboutProps {
  profile: Profile;
}

export const VisitAbout: FC<VisitAboutProps> = ({ profile }) => {
  return (
    <div className={styles.container}>
      <MarkdownPreview className={styles.markdown} source={profile.about} />
    </div>
  );
};
