import { createFileRoute } from "@tanstack/react-router";
import { TestPage } from "@/pages/test";

export const Route = createFileRoute("/_protected/_sidebar/test/$id")({
  component: TestPage,
});
