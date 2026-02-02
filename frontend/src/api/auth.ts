import type { LoginRequest, LoginResponse } from '@src/interfaces/auth';
import {
  API_BASE_URL,
  LOGIN_ENDPOINT,
  LOGIN_SECURE_ENDPOINT,
} from '@src/constants/app';

export const login = async (
  credentials: LoginRequest,
  secure?: boolean
): Promise<LoginResponse> => {
  const endpoint = secure ? `${LOGIN_SECURE_ENDPOINT}` : LOGIN_ENDPOINT;
  const response = await fetch(`${API_BASE_URL}/api${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });

  return response.json();
};
