import { useModalContext } from "@/context/useModalContext";
import classNames from "classnames";
import ErrorSvg from "@/assets/images/common/ErrorSvg.svg"

const GetInTouchStep4 = () => {
  const { formData, updateForm } = useModalContext();
 const handleChange = (field: "name" | "email" | "telegram", value: string) => {
   updateForm({ [field]: value });
 };
  const hasValue = (value?: string) => !!value?.trim();
  const isValidEmail = (email?: string) => {
    if (!email?.trim()) return true; // 空不报错（必填由父组件控制）
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email.trim());
  };
  const showEmailError =hasValue(formData.email) && !isValidEmail(formData.email);
  return (
    <div className="space-y-[34px]">
      <h2 className="font-medium text-white web:text-[32px] web:leading-[40px] mobile:text-[24px] mobile:leading-[32px]">
        Let&apos;s get introduced
      </h2>

      <div className="space-y-[32px]">
        {/* Your Name */}
        <div className="space-y-[8px]">
          <label className="block text-white/60 text-[16px] leading-[150%]">
            Your Name*
          </label>
          <input
            type="text"
            value={formData.name || ""}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="John Doe"
            className={classNames(
              "w-full bg-transparent border-b border-solid border-white/60 text-white placeholder-white/60",
              "focus:outline-none focus:border-white py-[12px] text-[16px] leading-[150%]",
              "transition-colors duration-200",
              hasValue(formData.name) && "border-white",
            )}
          />
        </div>

        {/* Email Address */}
        <div className="space-y-[8px] ">
          <label className="block text-white/60 text-[16px] leading-[150%]">
            E-mail Address*
          </label>
          <div className="relative">
            <input
            type="email"
            value={formData.email || ""}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="your@example.com"
            className={classNames(
              "w-full bg-transparent border-b border-solid border-white/60 text-white placeholder-white/60",
              "focus:outline-none focus:border-white py-[12px] text-[16px] leading-[150%]",
              "transition-colors duration-200",
              !hasValue(formData.email)
                ? "border-white/60 focus:border-white"
                : isValidEmail(formData.email)
                  ? "border-white focus:border-white"
                  : "border-[#FB3748] ",
            )}
          />
          {showEmailError && (
            <span className="absolute right-0 top-[20px]  w-[12px] h-[12px]">
              <ErrorSvg className="w-[12px] h-[12px]" />
            </span>
          )}
          </div>
 
        </div>

        {/* Telegram */}
        <div className="space-y-[8px]">
          <label className="block text-white/60 text-[16px] leading-[150%]">
            Telegram
          </label>
          <input
            type="text"
            value={formData.telegram || ""}
            onChange={(e) => handleChange("telegram", e.target.value)}
            placeholder="@yourusername"
            className={classNames(
              "w-full bg-transparent border-b border-solid border-white/60 text-white placeholder-white/60",
              "focus:outline-none focus:border-white/80 py-[12px] text-[16px] leading-[150%]",
              "transition-colors duration-200",
              hasValue(formData.telegram) && "border-white",
            )}
          />
        </div>
      </div>

      <p className="text-white/60 text-[14px] leading-[150%]  pb-[160px]">
        We promise. Your idea is 100% safe with us.
      </p>
    </div>
  );
};

export default GetInTouchStep4;
