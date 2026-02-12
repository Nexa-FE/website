import classNames from "classnames";
import CheckboxUncheckedSvg from "@/assets/images/common/CheckboxUnchecked.svg";
import CheckboxCheckedSvg from "@/assets/images/common/CheckboxChecked.svg";
import { useModalContext } from "@/context/useModalContext";

const SERVICES_OPTIONS = [
  "Branding",
  "UI/UX Design",
  "Motion & Video",
  "Other",
] as const;

const OPTIONS_OPTIONS = ["Brand Design", "LOGO Design"] as const;

export default function GetInTouchStep1() {
  const { formData, updateForm } = useModalContext();

  const isOtherSelected = formData.services?.includes("Other") ?? false;

  const toggleService = (value: string) => {
    const current = formData.services ?? [];
    let newServices: string[];

    if (current.includes(value)) {
      newServices = current.filter((v) => v !== value);
    } else {
      newServices = [...current, value];
    }

    updateForm({ services: newServices });

    if (!newServices.includes("Other") && formData.otherService) {
      updateForm({ otherService: "" });
    }
  };

  const toggleOption = (value: string) => {
    const current = formData.options ?? [];
    const newOptions = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    updateForm({ options: newOptions });
  };

  const hasValue = (value?: string) => !!value?.trim();

  return (
    <div className="mobile:vw-space-y-20 web:space-y-[32px]">
      <div className="web:text-[32px] mobile:vw-text-24 web:font-[500] text-white">
        What do you need?
      </div>
      <div className="mobile:vw-space-y-32 web:space-y-[32px]">
        <div>
          <label className="block text-white/60  web:text-[16px] mobile:vw-text-16 font-[500] web:mb-[16px] mobile:vw-mb-16">
            Services*
          </label>
          <div className="flex flex-wrap web:gap-[16px] mobile:vw-gap-16">
            {SERVICES_OPTIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => toggleService(item)}
                className={classNames(
                  "rounded-full web:text-[14px] mobile:vw-text-14 font-[500] box-border border-solid transition-colors duration-200",
                  formData.services?.includes(item)
                    ? "web:px-[32px] mobile:vw-px-32 web:py-[14px] mobile:vw-py-14 border-white/60 text-white mobile:vw-border-2 web:border-2 "
                    : "web:px-[33px] mobile:vw-px-33 web:py-[15px] mobile:vw-py-15 border-white/30 text-white/40 mobile:vw-border-1 web:border-[1px]",
                )}
              >
                {item}
              </button>
            ))}
          </div>
          {isOtherSelected && (
            <div className="mt-[32px] animate-fade-in">
              <label className="block text-white/60 web:mb-[8px] mobile:vw-mb-8 web:text-[16px] mobile:vw-text-16 leading-[150%]">
                Please Specify
              </label>
              <input
                type="text"
                value={formData.otherService || ""}
                onChange={(e) => updateForm({ otherService: e.target.value })}
                placeholder="Briefly describe the service you need"
                className={classNames(
                  "w-full bg-transparent border-b border-solid  text-white placeholder-white/60",
                  "focus:outline-none focus:border-white/80 py-[12px] web:text-[16px] mobile:vw-text-16 leading-[150%]",
                  "transition-colors duration-200",
                  "web:border-b-[1px] mobile:vw-border-b-1",
                  !hasValue(formData.otherService) && "border-white/60",
                )}
              />
            </div>
          )}
        </div>
        {/* Options */}
        {!isOtherSelected && (
          <div className="animate-fade-in">
            <label className="block text-white/60  web:text-[16px] mobile:vw-text-16 font-[500] web:mb-[16px] mobile:vw-mb-16">
              Options
            </label>
            <div className="flex flex-wrap web:gap-[16px] mobile:vw-gap-16">
              {OPTIONS_OPTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleOption(item)}
                  className={classNames(
                    "rounded-full web:text-[14px] mobile:vw-text-14 font-[500] box-border border-solid transition-colors duration-200",
                    (formData.options ?? []).includes(item)
                      ? "web:px-[32px] mobile:vw-px-32 web:py-[14px] mobile:vw-py-14 border-white/60 text-white mobile:vw-border-2 web:border-2 "
                      : "web:px-[33px] mobile:vw-px-33 web:py-[15px] mobile:vw-py-15 border-white/30 text-white/40 mobile:vw-border-1 web:border-[1px]",
                  )}>
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Need Development */}

        <label
          htmlFor="need-dev"
          className="flex items-center web:gap-[8px] mobile:vw-gap-6 cursor-pointer select-none"
        >
          <input
            type="checkbox"
            id="need-dev"
            checked={formData.needDevelopment ?? false}
            onChange={(e) => updateForm({ needDevelopment: e.target.checked })}
            className="sr-only"
          />
          <span className="web:w-[24px] mobile:vw-w-24 web:h-[24px] mobile:vw-h-24 flex items-center justify-center">
            {formData.needDevelopment ? (
              <CheckboxCheckedSvg className="w-full h-full" />
            ) : (
              <CheckboxUncheckedSvg className="w-full h-full" />
            )}
          </span>
          <span className="text-white/60 web:text-[16px] mobile:vw-text-16 font-[500]">
            Need Development?
          </span>
        </label>
      </div>
    </div>
  );
}
