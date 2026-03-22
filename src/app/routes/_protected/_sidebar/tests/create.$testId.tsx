import CreateTest from "@/widgets/tests/createTest/ui/createTest";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute(
    "/_protected/_sidebar/tests/create/$testId",
)({
    component: CreateTest,
});
