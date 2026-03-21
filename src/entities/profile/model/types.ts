export interface Profile {
  id: string;
  email: string;
  avatarUrl: string | null;
  firstName: string | null;
  lastName: string | null;
  middleName: string | null;
  about: string | null;
  phone: string | null;
  roles: Role[];
}

export interface UserForManagement extends Omit<Profile, "id"> {
  userId: string;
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
  expiresAt: Date;
}

export interface BanUserPayload {
  userId: string;
}
