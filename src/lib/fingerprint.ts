/**
 * 生成浏览器指纹
 * 基于浏览器特征生成唯一标识
 */

/**
 * 生成简单的浏览器指纹
 * 注意：这是一个简化版本，生产环境建议使用 fingerprintjs 库
 */
export async function generateFingerprint(): Promise<string> {
  const components: string[] = [];

  // 1. User Agent
  if (typeof navigator !== 'undefined') {
    components.push(navigator.userAgent || '');
  }

  // 2. 语言
  if (typeof navigator !== 'undefined') {
    components.push(navigator.language || '');
    components.push((navigator.languages || []).join(','));
  }

  // 3. 屏幕信息
  if (typeof screen !== 'undefined') {
    components.push(`${screen.width}x${screen.height}`);
    components.push(`${screen.colorDepth}`);
    components.push(`${screen.pixelDepth}`);
  }

  // 4. 时区
  if (typeof Intl !== 'undefined') {
    try {
      components.push(Intl.DateTimeFormat().resolvedOptions().timeZone);
    } catch (e) {
      // 忽略错误
    }
  }

  // 5. Canvas 指纹（如果可用）
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.textBaseline = 'top';
      ctx.font = '14px Arial';
      ctx.fillText('Fingerprint', 2, 2);
      components.push(canvas.toDataURL());
    }
  } catch (e) {
    // Canvas 不可用时忽略
  }

  // 6. WebGL 信息（如果可用）
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (gl) {
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugInfo) {
        components.push(gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL));
        components.push(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL));
      }
    }
  } catch (e) {
    // WebGL 不可用时忽略
  }

  // 7. 插件信息
  if (typeof navigator !== 'undefined' && navigator.plugins) {
    const plugins: string[] = [];
    for (let i = 0; i < navigator.plugins.length; i++) {
      plugins.push(navigator.plugins[i].name);
    }
    components.push(plugins.join(','));
  }

  // 8. 硬件并发数
  if (typeof navigator !== 'undefined' && 'hardwareConcurrency' in navigator) {
    components.push(String(navigator.hardwareConcurrency));
  }

  // 9. 设备内存（如果可用）
  if (typeof navigator !== 'undefined' && 'deviceMemory' in navigator) {
    components.push(String((navigator as any).deviceMemory));
  }

  // 组合所有组件并生成哈希
  const fingerprintString = components.join('|');
  
  // 简单的哈希函数
  let hash = 0;
  for (let i = 0; i < fingerprintString.length; i++) {
    const char = fingerprintString.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  
  return Math.abs(hash).toString(36) + Date.now().toString(36);
}

/**
 * 生成请求 token（前端使用）
 * @param fingerprint 浏览器指纹
 * @returns { token, timestamp }
 */
export function generateRequestToken(fingerprint: string): { token: string; timestamp: number } {
  const timestamp = Date.now();
  // 注意：前端需要使用 NEXT_PUBLIC_ 前缀的环境变量
  const secret = process.env.NEXT_PUBLIC_API_SECRET || 'default-secret-key-change-in-production';
  const data = `${fingerprint}:${timestamp}:${secret}`;
  
  // 简单的哈希（与后端保持一致）
  let hash = 0;
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  
  const token = Math.abs(hash).toString(36);
  
  return { token, timestamp };
}
