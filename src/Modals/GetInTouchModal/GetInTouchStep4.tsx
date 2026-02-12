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
    if (!email?.trim()) return true;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email.trim());
  };
  const showEmailError = hasValue(formData.email) && !isValidEmail(formData.email);
  return (
    <div className="mobile:vw-space-y-20 web:space-y-[32px]">
      <div className="web:text-[32px] mobile:vw-text-24 web:font-[500] text-white">
        Let&apos;s get introduced
      </div>
      <div className="web:space-y-[32px] mobile:vw-space-y-32">
        <div>
          <label className="block text-white/60 web:text-[16px] mobile:vw-text-16 leading-[150%] web:mb-[8px] mobile:vw-mb-8">
            Your Name*
          </label>
          <input
            type="text"
            value={formData.name || ""}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="John Doe"
            className={classNames(
              "w-full bg-transparent web:border-b-[1px] mobile:vw-border-b-1 border-solid border-white/60 text-white placeholder-white/60",
              "focus:outline-none focus:border-white web:py-[12px] mobile:vw-py-12 web:text-[16px] mobile:vw-text-16 leading-[150%]",
              "transition-colors duration-200",
              hasValue(formData.name) && "border-white",
            )} />
        </div>
        <div className="space-y-[8px] ">
          <label className="block text-white/60 web:text-[16px] mobile:vw-text-16 leading-[150%] web:mb-[8px] mobile:vw-mb-8">
            E-mail Address*
          </label>
          <div className="relative">
            <input
              type="email"
              value={formData.email || ""}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="your@example.com"
              className={classNames(
                "w-full bg-transparent web:border-b-[1px] mobile:vw-border-b-1 border-solid border-white/60 text-white placeholder-white/60",
                "focus:outline-none focus:border-white web:py-[12px] mobile:vw-py-12 web:text-[16px] mobile:vw-text-16 leading-[150%]",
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
        <div className="space-y-[8px]">
          <label className="block text-white/60 web:text-[16px] mobile:vw-text-16 leading-[150%] web:mb-[8px] mobile:vw-mb-8">
            Telegram
          </label>
          <input
            type="text"
            value={formData.telegram || ""}
            onChange={(e) => handleChange("telegram", e.target.value)}
            placeholder="@yourusername"
            className={classNames(
              "w-full bg-transparent  web:border-b-[1px] mobile:vw-border-b-1 border-solid border-white/60 text-white placeholder-white/60",
              "focus:outline-none focus:border-white web:py-[12px] mobile:vw-py-12 web:text-[16px] mobile:vw-text-16 leading-[150%]",
              "transition-colors duration-200",
              hasValue(formData.telegram) && "border-white",
            )} />
        </div>
      </div>
      <p className="text-white/60 web:text-[14px] mobile:vw-text-12 leading-[150%]  web:pb-[160px] mobile:vw-pb-160">
        We promise. Your idea is 100% safe with us.
      </p>
    </div>
  );
};

export default GetInTouchStep4;
