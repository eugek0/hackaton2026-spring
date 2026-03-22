import { useDroppable } from "@dnd-kit/react";
import type { FC, PropsWithChildren } from "react";
import styles from "./styles.module.scss";

const DropZone: FC = ({ children }: PropsWithChildren) => {
  const { ref } = useDroppable({
    id: "drop-zone",
  });

  return (
    <div ref={ref} className={styles.container}>
      {children}
    </div>
  );
};

export default DropZone;
