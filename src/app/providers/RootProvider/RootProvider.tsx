import type { FC } from "react";
import { RouterProvider } from "@tanstack/react-router";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ThemeProvider } from "@/shared/providers";
import { router } from "@/shared/router";
import { query } from "@/shared/query";
import { TooltipProvider } from "@/shared/shadcn/components/ui/tooltip";

export const RootProvider: FC = () => {
    return (
        <ThemeProvider>
            <TooltipProvider>
                <QueryClientProvider client={query}>
                    <ReactQueryDevtools />
                    <RouterProvider router={router} />
                </QueryClientProvider>
            </TooltipProvider>
        </ThemeProvider>
    );
};
