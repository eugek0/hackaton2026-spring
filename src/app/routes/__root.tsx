import * as React from "react";
import { createRootRoute, Outlet } from "@tanstack/react-router";
import { Toaster } from "@/shared/shadcn";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <React.Fragment>
      <Toaster />
      <Outlet />
    </React.Fragment>
  );
}
