import type { CreateUserFields } from "./types";

export const CREATE_USER_INITIAL_VALUE: CreateUserFields = {
  firstName: "",
  lastName: "",
  middleName: "",
  email: "",
  phone: "",
  password: "",
  expiresAt: undefined,
};
