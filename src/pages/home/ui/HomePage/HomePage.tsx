import type { FC } from "react";
import { AppSidebar, SidebarTriggerButton } from "@/widgets/sidebar";
import { SidebarProvider, SidebarInset } from "@/shared/shadcn";

export const HomePage: FC = () => {
  return (
    <SidebarProvider defaultOpen={false}>
      <AppSidebar />

      <SidebarInset>
        <header>
          <SidebarTriggerButton />
        </header>
      </SidebarInset>
    </SidebarProvider>
  );
};
