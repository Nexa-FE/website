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
    <div className="space-y-10 md:space-y-12">
      <h2 className="font-medium text-white web:text-[32px] web:leading-[40px] mobile:text-[24px] mobile:leading-[32px]">
        Project Details
      </h2>
      {/* Expected Timeline */}
      <div className="space-y-4">
        <label className="block text-white/80 text-base md:text-lg font-medium">
          Expected Timeline*
        </label>

        <div className="flex flex-wrap gap-3">
          {TIMELINE_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => handleTimelineSelect(option)}
              className={classNames(
                "rounded-full text-[14px] box-border border-solid  transition-colors",
                selectedTimeline === option
                  ? "px-[32px] py-[14px] border-white/60   text-white border-[2px]"
                  : "px-[33px] py-[15px] border-white/20 text-white/60 border-[1px]",
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Project Budget */}
      <div className="space-y-4">
        <label className="block text-white/80 text-base md:text-lg font-medium">
          Project budget (USD)*
        </label>

        <div className="flex flex-wrap gap-3">
          {BUDGET_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => handleBudgetSelect(option)}
              className={classNames(
                "rounded-full text-[14px] box-border border-solid  transition-colors",
                selectedBudget === option
                  ? "px-[32px] py-[14px] border-white/60   text-white border-[2px]"
                  : "px-[33px] py-[15px] border-white/20 text-white/60 border-[1px]",
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
