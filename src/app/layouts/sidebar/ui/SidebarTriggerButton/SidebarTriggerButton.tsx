import type { FC } from "react";
import { SidebarTrigger } from "@/shared/shadcn";
import styles from "./styles.module.scss";

export const SidebarTriggerButton: FC = () => {
  return <SidebarTrigger className={styles.trigger} />;
};
