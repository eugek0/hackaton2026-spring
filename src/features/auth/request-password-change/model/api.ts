import { transport } from "@/shared/transport";
import type { MutationMethod } from "@/shared/types";
import type { RequestPasswordChangePayload } from "./types";

export const requestPasswordChangeMethod: MutationMethod<
  RequestPasswordChangePayload,
  void
> = (payload) => transport.post("/auth/send-change-password-request", payload);
