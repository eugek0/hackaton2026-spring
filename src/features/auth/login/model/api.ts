import type { MutationMethod } from "@/shared/types";
import { transport } from "@/shared/transport";
import type { LoginMethodPayload, LoginMethodResponse } from "./types";

export const loginMethod: MutationMethod<
  LoginMethodPayload,
  LoginMethodResponse
> = (payload) => transport.post("/auth/login", payload);
