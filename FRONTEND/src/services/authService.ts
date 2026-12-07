
import api from "./api";

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt?: string;
}

interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    accessToken: string;
    refreshToken: string;
    tokenType: string;
    expiresIn: string;
  };
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
}

interface LoginData {
  email: string;
  password: string;
}

export const registerUser = async (userData: RegisterData) => {
  const response = await api.post("/auth/register", userData);
  return response.data;
};

export const loginUser = async (credentials: LoginData) => {
  const response = await api.post<AuthResponse>(
    "/auth/login",
    credentials
  );

  return response.data.data;
};
