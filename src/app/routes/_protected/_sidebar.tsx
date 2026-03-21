import { createFileRoute } from "@tanstack/react-router";
import { AppSidebar } from "../../layouts/sidebar";

export const Route = createFileRoute("/_protected/_sidebar")({
  component: AppSidebar,
});
