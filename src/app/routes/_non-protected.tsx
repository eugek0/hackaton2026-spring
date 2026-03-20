import { createFileRoute } from "@tanstack/react-router";
import { GuardLayout } from "../layouts";

export const Route = createFileRoute("/_non-protected")({
  component: RouteComponent,
});

function RouteComponent() {
  return <GuardLayout mode="non-protected" />;
}
