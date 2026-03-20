import { createFileRoute } from "@tanstack/react-router";
import { VerifyEmailPage } from "@/pages/auth/verify-email";

export const Route = createFileRoute(
  "/_non-protected/auth/verify-email/$activation",
)({
  component: VerifyEmailPage,
  validateSearch: (search) => ({
    mode: search.mode || "register",
  }),
});
