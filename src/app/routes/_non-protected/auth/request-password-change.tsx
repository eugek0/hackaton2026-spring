import { createFileRoute } from "@tanstack/react-router";
import { RequestPasswordChangePage } from "@/pages/auth/request-password-change";

export const Route = createFileRoute("/_non-protected/auth/request-password-change")({
  component: RequestPasswordChangePage,
});
