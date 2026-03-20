export interface VerifyRegisterEmailMethodPayload {
  activationLink: string;
  activationCode: string;
}

export interface VerifyLoginEmailMethodPayload {
  loginToken: string;
  otp: number;
}
