import classNames from "classnames";
import CheckcircleSvg from "@/assets/images/common/Checkcircle.svg";
import { CooperationModel } from "@/constants/services";

interface CooperationModelCardProps {
  modelType: CooperationModel;
  isRecommended: boolean;
  onSelect: () => void;
  selectedModel?: CooperationModel;
}

const modelContents: Record<
  CooperationModel,
  { description: string; features: string[] }> = {
  [CooperationModel.Subscription]: {
    description:
      "Embed our top-tier talent into your workflow. Enjoy the flexibility of a subscription with the reliability of an in-house team.",
    features: [
      "Async-first workflow",
      "Unlimited active requests",
      "Cancel anytime",
    ],
  },
  [CooperationModel.Project]: {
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

  const isActive =explicitlySelected || (selectedModel === undefined && isRecommended);

  const { description, features } = modelContents[modelType];

  return (
    <div
      onClick={onSelect}
      className={classNames(
        "relative web:rounded-[12px] mobile:vw-rounded-16 web:border-[1px] mobile:vw-border-2 border-solid",
        "web:p-[24px] mobile:vw-p-16 cursor-pointer transition-all duration-300",
        isActive ? "border-white/8 bg-white/4" : "border-white/8",
      )}
    >
      <div className="flex items-center web:mb-[10px] mobile:vw-mb-16 flex-wrap">
        <div className="flex items-center web:gap-[16px] mobile:vw-gap-16">
          <span
            className={classNames(
              "web:text-[24px] mobile:vw-text-20 shrink-0",
              isActive ? "text-white" : "text-white/80",
            )}
          >
            {modelType === CooperationModel.Subscription
              ? "Subscription"
              : "Project"}
          </span>

          {isRecommended && (
            <span className="inline-block web:text-[12px] mobile:vw-text-12 text-white/20 web:px-[24px] mobile:vw-px-24 web:py-[9px] mobile:vw-py-9 border-[1px] border-solid border-white/20 rounded-full">
              Popular
            </span>
          )}
        </div>

        {isActive && (
          <span className="ml-auto web:w-[20px] web:h-[20px] mobile:vw-w-20 mobile:vw-h-20">
            <CheckcircleSvg />
          </span>
        )}
      </div>

      <p className="text-white/60 web:text-[14px] mobile:vw-text-12 web:mb-[16px] mobile:vw-mb-16">
        {description}
      </p>

      <ul className="text-white/40 web:text-[14px] mobile:vw-text-12">
        {features.map((feature, index) => (
          <li key={index} className="line-height-[150%]">
            • {feature}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CooperationModelCard;
