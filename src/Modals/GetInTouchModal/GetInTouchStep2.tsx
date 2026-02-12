// GetInTouchStep2.tsx
import classNames from "classnames";
import { useModalContext } from "@/context/useModalContext";

const TIMELINE_OPTIONS = [
  "< 2 weeks",
  "1 - 3 months",
  "3 - 6 months",
  "6+ months",
] as const;

const BUDGET_OPTIONS = [
  "≤ $6K",
  "$10K-$20K",
  "$20K-$40K",
  "$50K-$60K",
  "> $100K",
] as const;

export default function GetInTouchStep2() {
  const { formData, updateForm } = useModalContext();
  const selectedTimeline = formData.timeline;
  const selectedBudget = formData.budget;

  const handleTimelineSelect = (value: string) => {
    if (selectedTimeline === value) {
      updateForm({ timeline: undefined });
    } else {
      updateForm({ timeline: value });
    }
  };

  const handleBudgetSelect = (value: string) => {
    if (selectedBudget === value) {
      updateForm({ budget: undefined });
    } else {
      updateForm({ budget: value });
    }
  };

  return (
    <div className="mobile:vw-space-y-20 web:space-y-[32px]">
      <div className="web:text-[32px] mobile:vw-text-24 web:font-[500] text-white">
        Project Details
      </div>
      {/* Expected Timeline */}
      <div className="mobile:vw-space-y-16 web:space-y-[16px]">
        <label className="block text-white/60  web:text-[16px] mobile:vw-text-16 font-[500] web:mb-[16px] mobile:vw-mb-16">
          Expected Timeline*
        </label>
        <div className="flex flex-wrap web:gap-[16px] mobile:vw-gap-16">
          {TIMELINE_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => handleTimelineSelect(option)}
              className={classNames(
                "rounded-full web:text-[14px] mobile:vw-text-14 font-[500] box-border border-solid transition-colors duration-200",
                selectedTimeline === option
                  ? "web:px-[32px] mobile:vw-px-32 web:py-[14px] mobile:vw-py-14 border-white/60 text-white mobile:vw-border-2 web:border-2 "
                  : "web:px-[33px] mobile:vw-px-33 web:py-[15px] mobile:vw-py-15 border-white/30 text-white/40 mobile:vw-border-1 web:border-[1px]",
              )}>
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Project Budget */}
      <div className="mobile:vw-space-y-16 web:space-y-[16px]">
        <label className="block text-white/60  web:text-[16px] mobile:vw-text-16 font-[500] web:mb-[16px] mobile:vw-mb-16">
          Project budget (USD)*
        </label>
        <div className="flex flex-wrap web:gap-[16px] mobile:vw-gap-16">
          {BUDGET_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => handleBudgetSelect(option)}
              className={classNames(
                "rounded-full web:text-[14px] mobile:vw-text-14 font-[500] box-border border-solid transition-colors duration-200",
                selectedBudget === option
                  ? "mobile:vw-px-32 web:px-[32px] mobile:vw-py-14 web:py-[14px] border-white/60   text-white border-[2px]"
                  : "mobile:vw-px-33 web:px-[33px] mobile:vw-py-15 web:py-[15px] border-white/20 text-white/60 border-[1px]",
              )}>
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
