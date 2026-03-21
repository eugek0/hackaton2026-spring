import type { FC } from "react";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarHeader,
} from "@/shared/shadcn/components/ui/sidebar";
import { MyProfileBadge } from "@/widgets/profile/my-profile-badge";
import { Dna, ListCheck, List, Settings } from "lucide-react";
import styles from "./styles.module.scss";
import { SidebarProvider } from "@/shared/shadcn";
import { SidebarTriggerButton } from "../SidebarTriggerButton/SidebarTriggerButton";
import { SidebarInset } from "@/shared/shadcn/components/ui/sidebar";
import { Link, Outlet } from "@tanstack/react-router";

export const AppSidebar: FC = () => {
    return (
        <SidebarProvider defaultOpen>
            <Sidebar>
                <SidebarHeader className={styles.sidebarHeader}>
                    <div className={styles.sidebarLogo}>
                        <div className={styles.sidebarLogoIcon}>
                            <Dna className={styles.sidebarLogoIconSvg} />
                        </div>
                        <h1 className={styles.sidebarLogoTitle}>
                            Проф
                            <span className={styles.sidebarLogoAccent}>
                                ДНК
                            </span>
                        </h1>
                    </div>
                </SidebarHeader>

                <SidebarContent>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <Link to='/tests'>
                                <SidebarMenuButton
                                    className={styles.sidebarMenuButton}
                                >
                                    <ListCheck />
                                    <span>Мои Опросники</span>
                                </SidebarMenuButton>
                            </Link>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuButton
                                className={styles.sidebarMenuButton}
                            >
                                <List />
                                <span>Список психологов</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuButton
                                className={styles.sidebarMenuButton}
                            >
                                <Settings />
                                <span>Профиль</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarContent>
                <SidebarFooter className={styles.sidebarFooter}>
                    <MyProfileBadge />
                </SidebarFooter>
            </Sidebar>

            <SidebarInset>
                <main className={styles["content"]}>
                    <SidebarTriggerButton />
                    <Outlet />
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
};
