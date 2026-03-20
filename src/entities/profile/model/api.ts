import { transport } from "@/shared/transport";
import type { QueryMethod } from "@/shared/types";
import type { GetProfileMethodResponse } from "./types";

export const getProfileMethod: QueryMethod<
  void,
  GetProfileMethodResponse
> = () => transport.get("/auth/profile");
