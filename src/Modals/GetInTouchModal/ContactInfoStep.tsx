import { useGetInTouchContext } from "@/context/useGetInTouchContext";
import UnderlineInput from "./components/UnderlinedInput";
import ErrorSvg from "@/assets/images/common/ErrorSvg.svg";
import GetInTouchButtonGroup from "./components/ButtonGroup";
import { useMemo, useState } from "react";
import { postAxios } from "@/lib/axios";
import { generateFingerprint, generateRequestToken } from "@/lib/fingerprint";
import GetInTouchModalHeader from "./components/Header";
import GetInTouchFormContainer from "./components/FormContainer";
import GetInTouchFormTitle from "./components/FormTitle";

const isValidEmail = (email?: string) => {
  if (!email?.trim()) return true;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email.trim());
};

const ContactInfoStep = () => {
  const { formData, updateForm, setCurrentStep } = useGetInTouchContext();
  const [loading, setLoading] = useState(false);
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
  }, [isEmailEmpty, formData.email])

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
        setCurrentStep(5); // ← 成功才弹窗
        // 可选：清空表单或关闭 GetInTouch 弹窗
        // updateForm({ name: "", email: "", telegram: "" });
        // setIsShowGetInTouchModal(false);
      } else {
        // 失败处理（可选：显示 toast 或 alert）
        // console.error("提交失败:", res?.message || "未知错误");
        // 未来可加 toast: toast.error(res?.message || "发送失败，请重试");
      }
    } catch (e) {
      console.error("提交失败:", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-col h-full web:gap-[20px] mobile:vw-gap-20">
      <GetInTouchModalHeader title={`Let's get introduced`} />

      <GetInTouchFormContainer>
        {/* Name */}
        <section>
          <GetInTouchFormTitle title="Your Name*" />

          <UnderlineInput
            value={formData.name}
            placeholder="John Doe"
            onChange={(val) => handleChange("name", val)}
            hasValue={!isNameEmpty}
          />
        </section>

        {/* Email */}
        <section>
          <GetInTouchFormTitle title="E-mail Address*" />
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
        </section>

        {/* Telegram */}
        <section>
          <GetInTouchFormTitle title="Telegram" />

          <UnderlineInput
            value={formData.telegram}
            placeholder="@yourusername"
            onChange={(val) => handleChange("telegram", val)}
            hasValue={!isTelegramEmpty}
          />
        </section>

        <p className="text-white/60 web:text-[14px] mobile:vw-text-12 leading-[150%]">
          We promise. Your idea is 100% safe with us.
        </p>
      </GetInTouchFormContainer>
      <GetInTouchButtonGroup disabled={disabled} loading={loading} onClick={handleSubmit} />
    </div>
  );
};

export default ContactInfoStep;
