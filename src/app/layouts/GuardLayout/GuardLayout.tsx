import type { FC } from "react";
import { Navigate, Outlet } from "@tanstack/react-router";
import { useGetProfileQuery } from "@/entities/profile";
import { FullscreenLoader } from "@/shared/ui";
import ChatButton from "@/widgets/ai-assistant/chat/ui/ChatButton/ChatButton";

export interface GuardLayoutProps {
    mode: GuardLayoutMode;
}

export type GuardLayoutMode = "protected" | "non-protected";

export const GuardLayout: FC<GuardLayoutProps> = ({ mode }) => {
    const { data: profile, isLoading } = useGetProfileQuery();

    if (isLoading) {
        return <FullscreenLoader />;
    }

    if (mode === "protected" && !profile) {
        return <Navigate to="/auth/login" />;
    }

    if (mode === "non-protected" && profile) {
        return <Navigate to="/" />;
    }

    return (
        <>
            <Outlet />
            <ChatButton />
        </>
    );
};
