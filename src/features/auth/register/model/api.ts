import { transport } from "@/shared/transport";
import type { MutationMethod } from "@/shared/types";
import type { RegisterMethodPayload, RegisterMethodResponse } from "./types";

export const registerMethod: MutationMethod<
  RegisterMethodPayload,
  RegisterMethodResponse
> = (payload) => transport.post("/auth/register", payload);
