import * as React from "react";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { createRootRoute, Outlet } from "@tanstack/react-router";
import { Toaster } from "@/shared/shadcn";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <React.Fragment>
      <TanStackRouterDevtools />
      <Toaster />
      <Outlet />
    </React.Fragment>
  );
}
