import classNames from "classnames";
import CheckcircleSvg from "@/assets/images/common/Checkcircle.svg";
import { ModelType } from "@/Modals/GetInTouchModal";

interface CooperationModelCardProps {
  modelType: ModelType;
  isRecommended: boolean;
  onSelect: () => void;
  selectedModel?: ModelType;
}
const modelContents: Record<
  ModelType,
  { description: string; features: string[] }
> = {
  subscription: {
    description:
      "Embed our top-tier talent into your workflow. Enjoy the flexibility of a subscription with the reliability of an in-house team.",
    features: [
      "Async-first workflow",
      "Unlimited active requests",
      "Cancel anytime",
    ],
  },
  project: {
    description:
      "A comprehensive solution for defined goals. We guarantee the scope, timeline, and quality, delivering a turnkey product ready for launch.",
    features: [
      "Fixed scope & timeline",
      "Deep-dive discovery",
      "Full ownership transfer",
    ],
  },
};

const CooperationModelCard = ({
  modelType,
  isRecommended,
  onSelect,
  selectedModel,
}: CooperationModelCardProps) => {
  const explicitlySelected = selectedModel === modelType;
  const isActive = explicitlySelected || (selectedModel === undefined && isRecommended);
  const isPopular = isRecommended;
  const { description, features } = modelContents[modelType];

  return (
    <div
      onClick={onSelect}
      className={classNames(
        "relative rounded-[12px] border-[1px] border-solid p-[24px]  cursor-pointer transition-all duration-300",
        isActive ? "border-white/8 bg-white/4 " : "border-white/8 ",
      )}
    >
      <div className="flex items-center gap-3 mb-[10px] flex-wrap">
        <div className="flex items-center gap-3">
          <span
            className={classNames(
              "text-[24px] shrink-0",
              isActive ? "text-white" : "text-white/80",
            )}
          >
            {modelType === "subscription" ? "Subscription" : "Project"}
          </span>

          {isPopular && (
            <span className="inline-block text-[12px] text-white/40 px-[24px] py-[9px] border-[1px] border-solid border-white/20 rounded-full">
              Popular
            </span>
          )}
        </div>

        {isActive && (
          <span className="ml-auto w-[20px] h-[20px]">
            <CheckcircleSvg />
          </span>
        )}
      </div>

      <>
        <p className="text-white/60 text-[14px] mb-[16px]">
          {description}
        </p>
        <ul className="text-white/40 text-[14px] ">
          {features.map((feature, index) => (
            <li key={index} className="line-height-[150%]">• {feature}</li>
          ))}
        </ul>
      </>
    </div>
  );
};

export default CooperationModelCard;
