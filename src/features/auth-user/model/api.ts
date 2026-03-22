import { transport } from "@/shared/transport";
import type { MutationMethod, QueryMethod } from "@/shared/types";
import type {
  CheckAuthLinkResponse,
  RegisterGuestPayload,
  RegisterGuestResponse,
  StartTestPayload,
  StartTestResponse,
  CompleteTestPayload,
  CompleteTestResponse,
} from "./types";

export const checkGuestLinkMethod: QueryMethod<
  string,
  CheckAuthLinkResponse
> = (token) => transport.get(`session-service/access/${token}`);

export const registerGuestMethod: MutationMethod<
  RegisterGuestPayload,
  RegisterGuestResponse
> = (payload) => transport.post("session-service/register", payload);

export const startTestMethod: MutationMethod<
  StartTestPayload,
  StartTestResponse
> = (payload) => transport.post("session-service/start", payload);

export const completeTestMethod: MutationMethod<
  CompleteTestPayload,
  CompleteTestResponse
> = (payload) => transport.post("session-service/complete", payload);
