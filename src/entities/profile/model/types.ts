export interface Profile {
  id: string;
  email: string;
  avatarUrl: string | null;
  firstName: string;
  lastName: string;
  middleName: string;
  about: string;
  phone: string;
  roles: Role[];
}

export interface UserForManagement extends Omit<Profile, "id"> {
  userId: string;
  expiresAt: string;
  isExpired: boolean;
}

export type Role = "ADMIN" | "USER";

export interface GetProfileMethodResponse {
  user: Profile;
}

export interface ProfileEditorStore {
  about: string;
  setAbout: (value: string) => void;
}

export interface EditAvatarPayload {
  file: File;
}

export interface EditUserInfoByUserPayload {
  about: string;
}

export interface GetUsersResponse {
  users: UserForManagement[];
}

export interface CreateUserPayload {
  firstName: string;
  middleName?: string;
  lastName: string;
  phone: string;
  email: string;
  password: string;
  expiresAt?: Date;
}

export interface EditUserPayload extends Omit<
  CreateUserPayload,
  "password" | "expiresAt"
> {
  userId: string;
  expiresAt?: string | null;
}

export interface BanUserPayload {
  userId: string;
}
