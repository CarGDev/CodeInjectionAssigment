export interface ExecuteCodeRequest {
  code: string;
  type?: 'sql' | 'js';
}

export interface ExecuteCodeResponse {
  success: boolean;
  type?: string;
  data?: unknown;
  message?: string;
}
