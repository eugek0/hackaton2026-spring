import { transport } from "@/shared/transport";
import type { MutationMethod, QueryMethod } from "@/shared/types";
import type {
  CheckAuthLinkResponse,
  RegisterGuestPayload,
  RegisterGuestResponse,
} from "./types";

export const checkGuestLinkMethod: QueryMethod<
  string,
  CheckAuthLinkResponse
> = (token) => transport.get(`/real-endpoint/${token}`);

export const registerGuestMethod: MutationMethod<
  RegisterGuestPayload,
  RegisterGuestResponse
> = (payload) => transport.post("/real-endpoint", payload);
