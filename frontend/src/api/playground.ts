import type {
  ExecuteCodeRequest,
  ExecuteCodeResponse,
} from '@src/interfaces/playground';
import {
  API_BASE_URL,
  EXECUTE_ENDPOINT,
  EXECUTE_SECURE_ENDPOINT,
} from '@src/constants/app';

export const executeCode = async (
  data: ExecuteCodeRequest,
  secure?: boolean
): Promise<ExecuteCodeResponse> => {
  const endpoint = secure ? `${EXECUTE_SECURE_ENDPOINT}` : EXECUTE_ENDPOINT;
  const response = await fetch(`${API_BASE_URL}/api${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  return response.json();
};
