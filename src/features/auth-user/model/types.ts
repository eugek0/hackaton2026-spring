export interface CheckAuthLinkResponse {
  TestID: string;
  GuestFound: boolean;
  GuestID: string;
  CanRegister: boolean;
  CanStart: boolean;
  AlreadyPassed: boolean;
  HasActiveAttempt: boolean;
  Message: string;
}

export interface RegisterGuestPayload {
  token: string;
  name: string;
  surname: string;
  patronymic: string;
  phone_number: string;
  email: string;
}

export interface RegisterGuestResponse {
  Guest: {
    ID: string;
    Name: string;
    Surname: string;
    Patronymic: string;
    PhoneNumber: string;
    Email: string;
  };
  TestID: string;
  CanStart: boolean;
  Message: string;
}

export interface StartTestPayload {
  test_id: string;
}

export interface StartTestResponse {
  AttemptID: string;
  TestID: string;
  Guest: {
    ID: string;
    Name: string;
    Surname: string;
    Patronymic: string;
    PhoneNumber: string;
    Email: string;
  };
}

export interface CompleteTestPayload {
  attempt_id: string;
}

export interface CompleteTestResponse {
  message: string;
}
