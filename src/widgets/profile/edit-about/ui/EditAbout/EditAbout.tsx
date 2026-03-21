import type { FC } from "react";
import { EditAboutMd } from "@/features/profile/edit-about-md";
import styles from "./styles.module.scss";
import { Card } from "@/shared/shadcn";

export const EditAbout: FC = () => {
  return (
    <Card className={styles["container"]}>
      <h1 className={styles["title"]}>О себе и о подходе</h1>
      <p>
        Эта информация отображается на вашей публичной визитке и помогает
        клиентам больше узнать о вас перед сессий. Пишите свободно - объем
        текста не ограничен.
      </p>
      <EditAboutMd className={styles["editor"]} />
    </Card>
  );
};
