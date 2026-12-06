import api from "@/config/api";
import type { LoginInput } from "@/modules/auth/types/authTypes";

const AUTH_PATH = "/auth";

export const loginApi = async (input: LoginInput): Promise<string | undefined> => {
  const response = await api.post(`${AUTH_PATH}/login`, input);
  const token = response.data.token;

  return token;
};
