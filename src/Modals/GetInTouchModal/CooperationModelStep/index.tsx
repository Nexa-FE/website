import {  useMemo } from "react";
import { useGetInTouchContext } from "@/context/useGetInTouchContext";
import { CooperationModel } from "@/constants/services";

import CooperationModelCard from "./CooperationModelCard";
import GetInTouchButtonGroup from "../components/ButtonGroup";

const CooperationModelStep = () => {
  const { formData, updateForm } = useGetInTouchContext();

  const selectedModel = formData.cooperationModel;
  const timeline = formData.timeline;
  const budget = formData.budget;

  // ✅ 推荐逻辑
  const getRecommendedModel = (
    timeline?: string,
    budget?: string,
  ): CooperationModel | null => {
    if (!timeline) return null;

    if (timeline === "6+ months") {
      return CooperationModel.Subscription;
    }

    if (timeline === "< 2 weeks" || timeline === "1 - 3 months") {
      return CooperationModel.Project;
    }

    if (timeline === "3 - 6 months") {
      if (!budget) return null;

      if (budget === "≤ $6K" || budget === "$10K-$20K") {
        return CooperationModel.Subscription;
      }

      if (
        budget === "$20K-$40K" ||
        budget === "$50K-$60K" ||
        budget === "> $100K"
      ) {
        return CooperationModel.Project;
      }
    }

    return null;
  };

  const recommended = useMemo(
    () => getRecommendedModel(timeline, budget),
    [timeline, budget],
  );

  const modelsOrder: CooperationModel[] =
    recommended === CooperationModel.Project
      ? [CooperationModel.Project, CooperationModel.Subscription]
      : [CooperationModel.Subscription, CooperationModel.Project];

  const handleSelect = (model: CooperationModel) => {
    updateForm({
      cooperationModel: selectedModel === model ? undefined : model,
    });
  };

  return (
    <div className="mobile:vw-space-y-20 web:space-y-[32px]">
      <div className="web:text-[32px] mobile:vw-text-24 web:font-[500] text-white">
        Cooperation Models
      </div>

      <div className="mobile:vw-space-y-8 web:space-y-[20px] flex flex-col">
        {modelsOrder.map((modelType) => (
          <CooperationModelCard
            key={modelType}
            modelType={modelType}
            isRecommended={recommended === modelType}
            selectedModel={selectedModel}
            onSelect={() => handleSelect(modelType)}
          />
        ))}
      </div>

      <GetInTouchButtonGroup />
    </div>
  );
};

export default CooperationModelStep;
