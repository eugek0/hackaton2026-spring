import { transport } from "@/shared/transport";
import type { MutationMethod } from "@/shared/types";
import type {
  VerifyLoginEmailMethodPayload,
  VerifyRegisterEmailMethodPayload,
} from "./types";

export const verifyRegisterEmailMethod: MutationMethod<
  VerifyRegisterEmailMethodPayload,
  void
> = (payload) => transport.post("/auth/verify-email", payload);

export const verifyLoginEmailMethod: MutationMethod<
  VerifyLoginEmailMethodPayload,
  void
> = (payload) => transport.post("/auth/verify-login", payload);
