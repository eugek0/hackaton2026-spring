import type { FC } from "react";
import { LogOut } from "lucide-react";
import { DropdownMenuItem } from "@/shared/shadcn";
import { useLogoutMutation } from "../../model/queries";

export const LogoutDropdownItem: FC = () => {
  const { mutate, isPending } = useLogoutMutation();

  const onClick = () => {
    mutate();
  };

  return (
    <DropdownMenuItem
      onClick={onClick}
      variant="destructive"
      loading={isPending}
      icon={<LogOut />}
    >
      Выйти
    </DropdownMenuItem>
  );
};
