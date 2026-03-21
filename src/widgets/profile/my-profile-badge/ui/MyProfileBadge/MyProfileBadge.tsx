import type { FC } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/shared/shadcn";
import { ProfileBadge, useGetProfileQuery } from "@/entities/profile";
import { LogoutDropdownItem } from "@/features/auth/logout";
import styles from "./styles.module.scss";
import { UserRound, ListChevronsUpDown } from "lucide-react";

export const MyProfileBadge: FC = () => {
  const { data: profile } = useGetProfileQuery();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className={styles["trigger"]}>
          <ProfileBadge profile={profile!} />
          <ListChevronsUpDown className={styles["accountIconSvg"]} />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="right"
        align="end"
        sideOffset={20}
        alignOffset={-10}
        className={styles["content"]}
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <div className={styles["account"]}>
              <UserRound className={styles["accountIconSvg"]} />
              <span>Аккаунт</span>
            </div>
          </DropdownMenuLabel>
          <LogoutDropdownItem />
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
