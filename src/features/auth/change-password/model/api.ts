import { transport } from "@/shared/transport";
import type { MutationMethod } from "@/shared/types";
import type { ChangePasswordMethodPayload } from "./types";

export const changePasswordMutation: MutationMethod<
  ChangePasswordMethodPayload,
  void
> = (payload) => transport.patch("/auth/change-password", payload);
