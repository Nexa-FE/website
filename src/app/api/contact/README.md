# 咨询表单 API 接口

## 接口地址
`POST /api/contact`

## 请求格式

### Headers
```
Content-Type: application/json
```

### Request Body
```typescript
{
  name: string;              // 必填：姓名
  email: string;             // 必填：邮箱
  phone?: string;            // 可选：电话
  company?: string;          // 可选：公司名称
  cooperationType: string;   // 必填：合作类型
  message: string;           // 必填：留言内容
  // 安全字段（前端自动添加，无需手动填写）
  fingerprint?: string;      // 浏览器指纹
  token?: string;            // 请求 token
  timestamp?: number;        // 时间戳
}
```

### 合作类型 (cooperationType)
- `brand-design` - 品牌设计
- `ux-design` - UX 设计
- `ui-design` - UI 设计
- `web-development` - 网站开发
- `mobile-development` - 移动端开发
- `other` - 其他

### 请求示例
```json
{
  "name": "张三",
  "email": "zhangsan@example.com",
  "phone": "13800138000",
  "company": "示例公司",
  "cooperationType": "brand-design",
  "message": "我们想要设计一个新的品牌形象...",
  "fingerprint": "abc123xyz",
  "token": "def456uvw",
  "timestamp": 1706342400000
}
```

**注意**：`fingerprint`、`token` 和 `timestamp` 字段需要前端自动生成，参考下面的前端集成说明。

## 响应格式

### 成功响应 (200)
```json
{
  "success": true,
  "message": "咨询信息已成功提交，我们会尽快与您联系！"
}
```

### 错误响应

#### 403 - 请求被拒绝
```json
{
  "success": false,
  "message": "请求来源无效"
}
```
或
```json
{
  "success": false,
  "message": "请求令牌无效或已过期"
}
```

#### 429 - 请求过于频繁
```json
{
  "success": false,
  "message": "提交过于频繁，请于 2024-01-28 10:00:00 后再试"
}
```
响应头包含：
- `X-RateLimit-Remaining`: 剩余请求次数
- `X-RateLimit-Reset`: 重置时间戳（毫秒）

#### 400 - 参数错误
```json
{
  "success": false,
  "message": "请填写所有必填字段"
}
```
或
```json
{
  "success": false,
  "message": "邮箱格式不正确"
}
```

#### 500 - 服务器错误
```json
{
  "success": false,
  "message": "提交失败，请稍后重试"
}
```
或
```json
{
  "success": false,
  "message": "邮件服务配置错误，请联系管理员"
}
```

## 安全防护机制

接口实现了多层安全防护：

1. **浏览器指纹识别**：基于浏览器特征生成唯一标识，用于识别和追踪用户
2. **频率限制**：每个用户（指纹）每天最多提交 5 次
3. **请求来源验证**：检测 User-Agent、Referer 等，拒绝来自终端工具（如 Postman、curl）的请求
4. **Token 验证**：每次请求需要携带有效的 token，防止重放攻击

### 前端集成示例

```typescript
import { generateFingerprint, generateRequestToken } from '@/lib/fingerprint';

async function submitContactForm(formData: ContactFormData) {
  // 1. 生成浏览器指纹
  const fingerprint = await generateFingerprint();
  
  // 2. 生成请求 token
  const { token, timestamp } = generateRequestToken(fingerprint);
  
  // 3. 提交表单（包含安全字段）
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...formData,
      fingerprint,
      token,
      timestamp,
    }),
  });
  
  return response.json();
}
```

## 环境变量配置

在 `.env` 文件中配置以下变量：

```env
# 开发模式
NEXT_PUBLIC_IS_DEV=true

# 飞书邮箱配置（发件账号）
LARK_EMAIL_USER=website@nexaideas.com
LARK_EMAIL_PASS=your-smtp-password
LARK_SMTP_HOST=smtp.larksuite.com
LARK_SMTP_PORT=587

# 收件邮箱（咨询表单最终发到这里；不配则默认 hi@nexaideas.com）
LARK_RECIPIENT_EMAIL=hi@nexaideas.com

# API 安全密钥（前后端保持一致）
API_SECRET=your-secret-key-change-in-production
NEXT_PUBLIC_API_SECRET=your-secret-key-change-in-production
```

## 注意事项

1. **Gmail 配置**：如果使用 Gmail，需要生成应用专用密码，而不是普通密码
   - 获取方式：https://support.google.com/accounts/answer/185833

2. **其他邮件服务商**：
   - QQ 邮箱：`SMTP_HOST=smtp.qq.com`, `SMTP_PORT=587`
   - 163 邮箱：`SMTP_HOST=smtp.163.com`, `SMTP_PORT=465`, `SMTP_SECURE=true`
   - 企业邮箱：根据服务商提供的 SMTP 配置

3. **安全**：确保 `.env` 文件已添加到 `.gitignore`，不要将敏感信息提交到代码仓库

4. **开发模式**：确保 `NEXT_PUBLIC_IS_DEV=true` 以启用 API Routes

5. **安全密钥**：生产环境务必修改 `API_SECRET` 和 `NEXT_PUBLIC_API_SECRET` 为强随机字符串

## 频率限制说明

- **限制规则**：每个浏览器指纹每天最多提交 5 次
- **时间窗口**：24 小时（从第一次请求开始计算）
- **重置机制**：超过 24 小时后自动重置计数
- **响应头**：成功响应会包含 `X-RateLimit-Remaining` 和 `X-RateLimit-Reset` 头

## 注意事项

⚠️ **重要**：
- 频率限制使用内存存储，服务器重启后会重置
- 生产环境建议使用 Redis 等持久化存储
- 浏览器指纹可能因浏览器设置变化而改变（如隐私模式、插件禁用等）
