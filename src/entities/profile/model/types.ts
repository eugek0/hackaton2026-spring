export interface Profile {
  id: string;
  email: string;
  avatarUrl: string | null;
}

export interface GetProfileMethodResponse {
  user: Profile;
}
