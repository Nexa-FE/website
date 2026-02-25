import { NextRequest } from 'next/server';

/**
 * 检查请求是否来自浏览器
 */
export function isBrowserRequest(request: NextRequest): boolean {
  const userAgent = request.headers.get('user-agent') || '';
  const referer = request.headers.get('referer') || '';
  const origin = request.headers.get('origin') || '';

  // 检查 User-Agent
  const browserPatterns = [
    /Mozilla/i,
    /Chrome/i,
    /Safari/i,
    /Firefox/i,
    /Edge/i,
    /Opera/i,
  ];

  const isBrowserUA = browserPatterns.some(pattern => pattern.test(userAgent));

  // 检查是否是常见的爬虫或工具
  const botPatterns = [
    /curl/i,
    /wget/i,
    /postman/i,
    /insomnia/i,
    /httpie/i,
    /python/i,
    /node/i,
    /axios/i,
    /fetch/i,
  ];

  const isBot = botPatterns.some(pattern => pattern.test(userAgent));

  // 检查 Referer 和 Origin（浏览器请求通常会有这些头）
  const hasRefererOrOrigin = !!referer || !!origin;

  // 如果是浏览器 UA 且有 Referer/Origin，或者不是明显的 bot
  return (isBrowserUA && hasRefererOrOrigin) || (!isBot && isBrowserUA);
}

/**
 * 从请求中提取指纹
 * 优先使用前端传递的指纹，否则使用 IP + User-Agent
 */
export function extractFingerprint(request: NextRequest, body?: any): string {
  // 优先使用前端传递的指纹
  if (body?.fingerprint) {
    return body.fingerprint;
  }

  // 降级方案：使用 IP + User-Agent
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ||
             request.headers.get('x-real-ip') ||
             'unknown';
  const userAgent = request.headers.get('user-agent') || 'unknown';
  
  // 简单的指纹生成
  return `${ip}:${userAgent}`.substring(0, 100); // 限制长度
}

/**
 * 验证请求的完整性
 */
export function validateRequest(request: NextRequest, body: any): {
  valid: boolean;
  reason?: string;
} {
  // 检查 Content-Type
  const contentType = request.headers.get('content-type');
  if (!contentType?.includes('application/json')) {
    return {
      valid: false,
      reason: 'Invalid content type',
    };
  }

  // 检查是否有指纹
  if (!body?.fingerprint) {
    return {
      valid: false,
      reason: 'Missing fingerprint',
    };
  }

  // 检查是否有 token
  if (!body?.token || !body?.timestamp) {
    return {
      valid: false,
      reason: 'Missing security token',
    };
  }

  return { valid: true };
}
