export interface LoginInput {
    userName: string;
    password: string;
}

export enum SessionTabStatus {
  Checking = "CHECKING",
  Active = "ACTIVE",
  Blocked = "BLOCKED",
  Unsupported = "UNSUPPORTED",
}