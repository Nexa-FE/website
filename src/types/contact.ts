export type CooperationType = 
  | 'brand-design' 
  | 'ux-design' 
  | 'ui-design' 
  | 'web-development' 
  | 'mobile-development'
  | 'other';

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  cooperationType: CooperationType;
  message: string;
  phone?: string;
  // 安全字段（前端自动添加）
  fingerprint?: string; // 浏览器指纹
  token?: string; // 请求 token
  timestamp?: number; // 时间戳
}

export interface ContactFormResponse {
  success: boolean;
  message: string;
}
