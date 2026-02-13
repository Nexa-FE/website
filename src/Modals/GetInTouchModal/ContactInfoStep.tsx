import { useGetInTouchContext } from "@/context/useGetInTouchContext";
import UnderlineInput from "./components/UnderlinedInput";
import ErrorSvg from "@/assets/images/common/ErrorSvg.svg";
import GetInTouchButtonGroup from "./components/ButtonGroup";


const ContactInfoStep = () => {
  const { formData, updateForm } = useGetInTouchContext();
    const handleChange = (
      field: "name" | "email" | "telegram",
      value: string,
    ) => {
      updateForm({ [field]: value });
    };
    const hasValue = (value?: string) => !!value?.trim();
    const isValidEmail = (email?: string) => {
      if (!email?.trim()) return true;
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      return emailRegex.test(email.trim());
    };
    const showEmailError =
      hasValue(formData.email) && !isValidEmail(formData.email);

    const isValidContactInfoSelection = () => {
      const name = formData.name?.trim();
      const email = formData.email?.trim();

      if (!name || !email) return false;

      const isEmailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
        email,
      );
      return isEmailValid;
    }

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
            hasValue={hasValue(formData.name)}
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
            hasValue={hasValue(formData.email)}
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
            hasValue={hasValue(formData.telegram)}
          />
        </div>
      </div>

      <p className="text-white/60 web:text-[14px] mobile:vw-text-12 leading-[150%] web:pb-[160px] mobile:vw-pb-160">
        We promise. Your idea is 100% safe with us.
      </p>
      <GetInTouchButtonGroup disabled={!isValidContactInfoSelection()} />
    </div>
  );
};

export default ContactInfoStep;
