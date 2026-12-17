export interface LoginInput {
    userName: string;
    password: string;
}

export enum SessionTabStatus {
  checking = "checking",
  active = "active",
  blocked = "blocked",
  unsupported = "unsupported",
}