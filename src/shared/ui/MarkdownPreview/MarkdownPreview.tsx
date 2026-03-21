import type { FC } from "react";
import MDEditor from "@uiw/react-md-editor";
import styles from "./styles.module.scss";
import type { MarkdownPreviewProps } from "./types";
import { cn } from "@/shared/shadcn";

export const MarkdownPreview: FC<MarkdownPreviewProps> = ({
  className,
  ...props
}) => {
  return (
    <MDEditor.Markdown
      className={cn(styles["container"], className)}
      {...props}
    />
  );
};
