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
  const toggleService = (value: string) => {
    updateForm({
      services: formData.services.includes(value)
        ? formData.services.filter((v) => v !== value)
        : [...formData.services, value],
    });
  };
  const toggleOption = (value: string) => {
    const current = formData.options ?? [];
    const newOptions = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];

    updateForm({ options: newOptions });
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl md:text-[32px] font-medium text-white">
        What do you need?
      </h2>

      <div className="space-y-6">
        <div>
          <label className="block text-white/80 mb-3 text-sm font-medium">
            Services*
          </label>
          <div className="flex flex-wrap gap-3">
            {SERVICES_OPTIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => toggleService(item)}
                className={classNames(
                  "rounded-full text-[14px] box-border border-solid  transition-colors",
                  formData.services.includes(item)
                    ? "px-[32px] py-[14px] border-white/60   text-white border-[2px]"
                    : "px-[33px] py-[15px] border-white/60 text-white/20 border-[1px]",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-white/80 mb-3 text-sm font-medium">
            Options
          </label>
          <div className="flex flex-wrap gap-3">
            {OPTIONS_OPTIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => toggleOption(item)}
                className={classNames(
                  "rounded-full text-[14px] box-border border-solid  transition-colors",
                  (formData.options ?? []).includes(item)
                    ? "px-[32px] py-[14px] border-white/60   text-white border-[2px]"
                    : "px-[33px] py-[15px] border-white/20 text-white/60 border-[1px]",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 pb-[202px]">
          <label
            htmlFor="need-dev"
            className="flex items-center gap-3 cursor-pointer select-none"
          >
            <input
              type="checkbox"
              id="need-dev"
              checked={formData.needDevelopment ?? false}
              onChange={(e) =>
                updateForm({ needDevelopment: e.target.checked })
              }
              className="sr-only"
            />

            {/* 自定义图标 */}
            <span className="w-5 h-5 flex items-center justify-center">
              {formData.needDevelopment ? (
                <CheckboxCheckedSvg className="w-full h-full" />
              ) : (
                <CheckboxUncheckedSvg className="w-full h-full" />
              )}
            </span>

            <span className="text-white/90">Need Development?</span>
          </label>
        </div>
      </div>
    </div>
  );
}
