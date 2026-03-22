import { createFileRoute } from "@tanstack/react-router";
import { AttemptPage } from "@/pages/attempt/ui/AttemptPage";

export const Route = createFileRoute("/attempt/$attemptId")({
  component: RouteComponent,
});

function RouteComponent() {
  const { attemptId } = Route.useParams();

  return <AttemptPage attemptId={attemptId} />;
}
