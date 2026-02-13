import { useGetInTouchContext } from "@/context/useGetInTouchContext";
import UnderlineInput from "./components/UnderlinedInput";
import ErrorSvg from "@/assets/images/common/ErrorSvg.svg";
import GetInTouchButtonGroup from "./components/ButtonGroup";
import { useMemo, useState } from "react";
import { postAxios } from "@/lib/axios";
import { generateFingerprint, generateRequestToken } from "@/lib/fingerprint";
import { useModalContext } from "@/context/useModalContext";

const isValidEmail = (email?: string) => {
  if (!email?.trim()) return true;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email.trim());
};

const ContactInfoStep = () => {
  const { formData, updateForm } = useGetInTouchContext();
  const [loading, setLoading] = useState(false);
  const { setIsShowPostSuccessModal } = useModalContext();
  const handleChange = (
    field: "name" | "email" | "telegram",
    value: string,
  ) => {
    updateForm({ [field]: value });
  };

  const { isNameEmpty, isEmailEmpty, isTelegramEmpty } = useMemo(() => {
    return {
      isNameEmpty: formData.name?.trim() === "",
      isEmailEmpty: formData.email?.trim() === "",
      isTelegramEmpty: formData.telegram?.trim() === "",
    }
  }, [formData])

  const showEmailError = useMemo(() => {
    return !isEmailEmpty && !isValidEmail(formData.email);
  }, [isEmailEmpty])

  const disabled = useMemo(() => {
    return isNameEmpty || isEmailEmpty || showEmailError || loading;
  }, [isNameEmpty, isEmailEmpty, showEmailError, loading])

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const fingerprint = await generateFingerprint();
      const { token, timestamp } = generateRequestToken(fingerprint);
      const payload = {
        ...formData,
        fingerprint,
        token,
        timestamp,
      };
      const res = (await postAxios({
        url: "/api/contact",
        data: payload,
      })) as { success?: boolean; message?: string };
      if (res?.success === true) {
        setIsShowPostSuccessModal(true); // ← 成功才弹窗
        // 可选：清空表单或关闭 GetInTouch 弹窗
        // updateForm({ name: "", email: "", telegram: "" });
        // setIsShowGetInTouchModal(false);
      } else {
        // 失败处理（可选：显示 toast 或 alert）
        console.error("提交失败:", res?.message || "未知错误");
        // 未来可加 toast: toast.error(res?.message || "发送失败，请重试");
      }
    } catch (e) {
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mobile:vw-space-y-20 web:space-y-[32px]">
      <div className="web:text-[32px] mobile:vw-text-24 web:font-[500] text-white">
        Let&apos;s get introduced
      </div>

      <div className="web:space-y-[32px] mobile:vw-space-y-32">
        {/* Name */}
        <div>
          <label className="block text-white/60 web:text-[16px] mobile:vw-text-16 leading-[150%] web:mb-[8px] mobile:vw-mb-8">
            Your Name*
          </label>

          <UnderlineInput
            value={formData.name}
            placeholder="John Doe"
            onChange={(val) => handleChange("name", val)}
            hasValue={!isNameEmpty}
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-white/60 web:text-[16px] mobile:vw-text-16 leading-[150%] web:mb-[8px] mobile:vw-mb-8">
            E-mail Address*
          </label>

          <UnderlineInput
            type="email"
            value={formData.email}
            placeholder="your@example.com"
            onChange={(val) => handleChange("email", val)}
            hasValue={!isEmailEmpty}
            error={showEmailError}
            showErrorIcon={showEmailError}
            ErrorIcon={ErrorSvg}
          />
        </div>

        {/* Telegram */}
        <div>
          <label className="block text-white/60 web:text-[16px] mobile:vw-text-16 leading-[150%] web:mb-[8px] mobile:vw-mb-8">
            Telegram
          </label>

          <UnderlineInput
            value={formData.telegram}
            placeholder="@yourusername"
            onChange={(val) => handleChange("telegram", val)}
            hasValue={!isTelegramEmpty}
          />
        </div>
      </div>

      <p className="text-white/60 web:text-[14px] mobile:vw-text-12 leading-[150%] web:pb-[160px] mobile:vw-pb-160">
        We promise. Your idea is 100% safe with us.
      </p>
      <GetInTouchButtonGroup disabled={disabled} loading={loading} onClick={handleSubmit} />
    </div>
  );
};

export default ContactInfoStep;
