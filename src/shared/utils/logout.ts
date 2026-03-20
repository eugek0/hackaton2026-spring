import { query } from "../query";
import { router } from "../router";

export const logout = async () => {
  query.setQueryData(["profile"], null);
  const route = router.state.matches.at(-1);
  if (!route?.routeId.includes("_non-protected"))
    router.navigate({ to: "/auth/login" });
};
