import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { ContactFormData } from '@/types/contact';
import { checkRateLimit, verifyRequestToken } from '@/lib/rateLimiter';
import { isBrowserRequest, extractFingerprint, validateRequest } from '@/lib/requestValidator';
import { Services } from '@/constants/services';

// 邮件配置类型（nodemailer 使用 auth.pass）
interface EmailConfig {
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string;
    pass: string;
  };
}

// 获取邮件配置（trim 避免 .env 行内注释被读入）
function getEmailConfig(): EmailConfig {
  const host = (process.env.LARK_SMTP_HOST || 'smtp.larksuite.com').trim();
  const port = parseInt((process.env.LARK_SMTP_PORT || '587').trim(), 10);
  const secure = port === 465;
  const user = (process.env.LARK_EMAIL_USER || '').trim();
  const password = (process.env.LARK_EMAIL_PASS || '').trim();

  if (!user || !password) {
    throw new Error(
      'SMTP 未配置：请设置 LARK_EMAIL_USER 和 LARK_EMAIL_PASS。' +
      '若在 .env 中写了行内注释，请把注释放到单独一行。'
    );
  }

  return {
    host,
    port,
    secure,
    auth: {
      user,
      pass: password,
    },
  };
}

// 生成邮件内容
function generateEmailContent(data: ContactFormData): string {
  const text = `
    <h2>新的咨询表单提交</h2>
    <p><strong>姓名：</strong>${data.name}</p>
    <p><strong>邮箱：</strong>${data.email}</p>
    ${data.telegram ? `<p><strong>Telegram：</strong>${data.telegram}</p>` : ''}
    <br />
    <p><strong>服务：</strong>${data.services}</p>
    ${data.services === Services.Other ? `<p><strong>其他服务：</strong>${data.otherService}</p>` : ''}
    ${data.options.length > 0 ? `<p><strong>选项：</strong>${data.options.join(', ')}</p>` : ''}
    ${data.needDevelopment ? `<p><strong>需要开发：</strong>是</p>` : ''}
    <p><strong>时间：</strong>${data.timeline}</p>
    <p><strong>预算：</strong>${data.budget}</p>
    <p><strong>合作类型：</strong>${data.cooperationModel}</p>
  `;
  
  return text;
}

export async function POST(request: NextRequest) {
  try {
    const data: ContactFormData = await request.json();

    // ========== 安全验证 ==========
    
    // 1. 检查请求来源（防止终端/Postman 直接调用）
    if (!isBrowserRequest(request)) {
      return NextResponse.json(
        { success: false, message: '请求来源无效' },
        { status: 403 }
      );
    }

    // 2. 验证请求完整性
    const validation = validateRequest(request, data);
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, message: '请求验证失败' },
        { status: 400 }
      );
    }

    // 3. 提取指纹
    const fingerprint = extractFingerprint(request, data);
    if (!fingerprint) {
      return NextResponse.json(
        { success: false, message: '无法识别请求来源' },
        { status: 400 }
      );
    }

    // 4. 验证 token
    if (data.token && data.timestamp) {
      const tokenValid = verifyRequestToken(data.token, fingerprint, data.timestamp);
      if (!tokenValid) {
        return NextResponse.json(
          { success: false, message: '请求令牌无效或已过期' },
          { status: 403 }
        );
      }
    }

    // 5. 检查频率限制（每天最多 5 次）
    const rateLimit = checkRateLimit(fingerprint, 5, 24 * 60 * 60 * 1000);
    if (!rateLimit.allowed) {
      const resetDate = new Date(rateLimit.resetTime);
      return NextResponse.json(
        { 
          success: false, 
          message: `提交过于频繁，请于 ${resetDate.toLocaleString('zh-CN')} 后再试` 
        },
        { 
          status: 429,
          headers: {
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': rateLimit.resetTime.toString(),
          }
        }
      );
    }

    // ========== 业务逻辑验证 ==========

    // 验证必填字段
    if (!data.services || !data.email || !data.timeline || !data.budget || !data.cooperationModel || !data.name) {
      return NextResponse.json(
        { success: false, message: '请填写所有必填字段' },
        { status: 400 }
      );
    }

    // 验证邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return NextResponse.json(
        { success: false, message: '邮箱格式不正确' },
        { status: 400 }
      );
    }

    // 获取邮件配置
    const emailConfig = getEmailConfig();
    // 咨询统一发到公司邮箱；可用 LARK_RECIPIENT_EMAIL 覆盖
    const recipientEmail = (process.env.LARK_RECIPIENT_EMAIL || 'hi@nexaideas.com').trim();

    // 创建邮件传输器
    const transporter = nodemailer.createTransport(emailConfig);

    // 发送邮件
    await transporter.sendMail({
      from: `"网站咨询表单" <${emailConfig.auth.user}>`,
      to: recipientEmail,
      replyTo: data.email,
      subject: `新的咨询：${data.services} - ${data.name}`,
      html: generateEmailContent(data),
    });

    return NextResponse.json({
      success: true,
      message: '咨询信息已成功提交，我们会尽快与您联系！',
    }, {
      headers: {
        'X-RateLimit-Remaining': rateLimit.remaining.toString(),
        'X-RateLimit-Reset': rateLimit.resetTime.toString(),
      }
    });
  } catch (error) {
    console.error('发送邮件失败:', error);
    
    // 如果是配置错误，返回更明确的错误信息
    if (error instanceof Error && error.message.includes('SMTP')) {
      return NextResponse.json(
        { success: false, message: '邮件服务配置错误，请联系管理员' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: false, message: '提交失败，请稍后重试' },
      { status: 500 }
    );
  }
}
