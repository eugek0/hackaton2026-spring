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

export const MyProfileBadge: FC = () => {
  const { data: profile } = useGetProfileQuery();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className={styles["trigger"]}>
          <ProfileBadge profile={profile!} />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Действия</DropdownMenuLabel>
          <LogoutDropdownItem />
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
