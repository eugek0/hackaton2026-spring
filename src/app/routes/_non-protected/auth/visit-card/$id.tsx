import { createFileRoute } from "@tanstack/react-router";
import { VisitCardPage } from "@/pages/visit-card/ui/VisitCardPage";

export const Route = createFileRoute("/_non-protected/auth/visit-card/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  return <VisitCardPage />;
}
