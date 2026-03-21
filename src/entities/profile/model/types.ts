export interface Profile {
  id: string;
  email: string;
  avatarUrl: string | null;
  firstName: string | null;
  lastName: string | null;
  middleName: string | null;
  about: string;
  phone: string | null;
}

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
