// 频率限制器
// 使用内存存储，生产环境建议使用 Redis

interface RateLimitRecord {
  count: number;
  resetTime: number; // 重置时间戳（毫秒）
  lastRequestTime: number; // 最后一次请求时间
}

// 存储每个指纹的请求记录
const rateLimitStore = new Map<string, RateLimitRecord>();

// 清理过期记录（每小时执行一次）
setInterval(() => {
  const now = Date.now();
  for (const [key, record] of rateLimitStore.entries()) {
    if (now > record.resetTime) {
      rateLimitStore.delete(key);
    }
  }
}, 60 * 60 * 1000); // 每小时清理一次

/**
 * 检查是否超过频率限制
 * @param fingerprint 浏览器指纹或 IP
 * @param maxRequests 最大请求次数
 * @param windowMs 时间窗口（毫秒），默认 24 小时
 * @returns { allowed: boolean, remaining: number, resetTime: number }
 */
export function checkRateLimit(
  fingerprint: string,
  maxRequests: number = 5,
  windowMs: number = 24 * 60 * 60 * 1000
): { allowed: boolean; remaining: number; resetTime: number } {
  const now = Date.now();
  const record = rateLimitStore.get(fingerprint);

  if (!record || now > record.resetTime) {
    // 新记录或已过期，重置
    const resetTime = now + windowMs;
    rateLimitStore.set(fingerprint, {
      count: 1,
      resetTime,
      lastRequestTime: now,
    });
    return {
      allowed: true,
      remaining: maxRequests - 1,
      resetTime,
    };
  }

  // 检查是否超过限制
  if (record.count >= maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      resetTime: record.resetTime,
    };
  }

  // 增加计数
  record.count += 1;
  record.lastRequestTime = now;
  rateLimitStore.set(fingerprint, record);

  return {
    allowed: true,
    remaining: maxRequests - record.count,
    resetTime: record.resetTime,
  };
}

/**
 * 生成简单的请求 token（防止直接调用）
 * @param fingerprint 浏览器指纹
 * @param timestamp 时间戳
 * @returns token
 */
export function generateRequestToken(fingerprint: string, timestamp: number): string {
  // 简单的 token 生成（生产环境可以使用更复杂的加密）
  const secret = process.env.API_SECRET || process.env.NEXT_PUBLIC_API_SECRET || 'default-secret-key-change-in-production';
  const data = `${fingerprint}:${timestamp}:${secret}`;
  
  // 简单的哈希（生产环境建议使用 crypto.createHash）
  let hash = 0;
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  
  return Math.abs(hash).toString(36);
}

/**
 * 验证请求 token
 */
export function verifyRequestToken(
  token: string,
  fingerprint: string,
  timestamp: number,
  maxAge: number = 5 * 60 * 1000 // 5 分钟有效期
): boolean {
  const now = Date.now();
  
  // 检查时间戳是否过期
  if (Math.abs(now - timestamp) > maxAge) {
    return false;
  }
  
  // 验证 token
  const expectedToken = generateRequestToken(fingerprint, timestamp);
  return token === expectedToken;
}
