import type { FC } from "react";
import { useGetProfileByIdQuery } from "@/entities/profile/model/queries";
import styles from "./styles.module.scss";
import { VisitName } from "@/entities/profile/ui/VisitName/VisitName";
import { VisitAbout } from "@/entities/profile/ui/VisitAbout/VisitAbout";

export interface VisitCardPageProps {
  id: string;
}

export const VisitCardPage: FC<VisitCardPageProps> = ({ id }) => {
  const { data: profile, isLoading, isError } = useGetProfileByIdQuery(id);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Failed to load visit card</div>;
  }

  if (!profile) {
    return <div>Profile not found</div>;
  }

  return (
    <div className={styles.container}>
      <VisitName profile={profile} />
      <VisitAbout profile={profile} />
    </div>
  );
};
