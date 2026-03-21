import { transport } from "@/shared/transport";
import type { MutationMethod, QueryMethod } from "@/shared/types";
import type {
  EditAvatarPayload,
  EditUserInfoByUserPayload,
  GetProfileMethodResponse,
} from "./types";

export const getProfileMethod: QueryMethod<
  void,
  GetProfileMethodResponse
> = () => transport.get("/auth/profile");

export const editAvatarMethod: MutationMethod<EditAvatarPayload, void> = (
  payload,
) => {
  const formData = new FormData();
  formData.append("avatar", payload.file);

  return transport.post("/auth/user/avatar", formData);
};

export const editUserInfoByUserMutation: MutationMethod<
  EditUserInfoByUserPayload,
  void
> = (payload) => transport.patch("/auth/edit-by-user", payload);

export const getProfileById: QueryMethod<string, GetProfileMethodResponse> = (
  id,
) => transport.get(`/auth/one-user?userId=${id}`);
