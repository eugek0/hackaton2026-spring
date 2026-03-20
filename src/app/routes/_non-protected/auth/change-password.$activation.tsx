import { createFileRoute } from "@tanstack/react-router";
import { ChangePasswordPage } from "@/pages/auth/change-password";

export const Route = createFileRoute(
  "/_non-protected/auth/change-password/$activation",
)({
  component: ChangePasswordPage,
});
