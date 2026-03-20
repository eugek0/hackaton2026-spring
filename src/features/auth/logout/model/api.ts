import { transport } from "@/shared/transport";
import type { MutationMethod } from "@/shared/types";

export const logoutMethod: MutationMethod<void, void> = () =>
  transport.get("/auth/logout");
