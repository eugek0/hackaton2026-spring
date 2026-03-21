import { createFileRoute } from "@tanstack/react-router";
import { VisitCardPage } from "@/pages/visit-card/ui/VisitCardPage";

export const Route = createFileRoute("/visit-card/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  const { id } = Route.useParams();
  return <VisitCardPage id={id} />;
}
