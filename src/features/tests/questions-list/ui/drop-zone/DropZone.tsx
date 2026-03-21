import { useDroppable } from "@dnd-kit/react";
import type { FC, PropsWithChildren } from "react";

const DropZone: FC = ({ children }: PropsWithChildren) => {
    const { ref } = useDroppable({
        id: "drop-zone",
    });

    return (
        <div
            ref={ref}
        >
            {children}
        </div>
    );
};

export default DropZone