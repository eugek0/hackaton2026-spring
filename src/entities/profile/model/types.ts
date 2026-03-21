export interface Profile {
  id: string;
  email: string;
  avatarUrl: string | null;
  firstName: string;
  lastName: string;
  middleName: string;
  about: string;
  phone: string;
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
