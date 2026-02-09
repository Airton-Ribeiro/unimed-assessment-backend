export interface SendCodeRequestDTO {
  email: string;
}

export interface SendCodeResponseDTO {
  message: string;
  success: boolean;
}

export interface VerifyCodeRequestDTO {
  email: string;
  code: string;
}

export interface VerifyCodeResponseDTO {
  message: string;
  success: boolean;
  token?: string;
  email?: string;
}
