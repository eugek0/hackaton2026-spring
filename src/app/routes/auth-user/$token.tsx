import { createFileRoute } from "@tanstack/react-router";
import { AuthUserPage } from "@/pages/auth-user";

export const Route = createFileRoute("/auth-user/$token")({
  component: RouteComponent,
});

function RouteComponent() {
  const { token } = Route.useParams();

  return <AuthUserPage token={token} />;
}
