import { FormData } from "@/context/useGetInTouchContext";

export interface ContactFormData extends FormData {
  // 安全字段（前端自动添加）
  fingerprint?: string; // 浏览器指纹
  token?: string; // 请求 token
  timestamp?: number; // 时间戳
}

export interface ContactFormResponse {
  success: boolean;
  message: string;
}
