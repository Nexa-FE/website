// GetInTouchStep3.tsx
import { useState } from "react";
import { ModelType } from "@/Modals/GetInTouchModal";
import { useModalContext } from "@/context/useModalContext";

import CooperationModelCard from "./CooperationModelCard"; // ← 新组件

const GetInTouchStep3 = () => {
  const { formData, updateForm } = useModalContext();
  const selectedModel = formData.cooperationModel as ModelType | undefined;
  const timeline = formData.timeline;
  const budget = formData.budget;
  const getRecommendedModel = (
    timeline?: string,
    budget?: string,
  ): "subscription" | "project" | null => {
    if (!timeline) return null;

    if (timeline === "6+ months") {
      return "subscription";
    }

    if (timeline === "< 2 weeks" || timeline === "1 - 3 months") {
      return "project";
    }

    if (timeline === "3 - 6 months") {
      if (!budget) return null;

      if (budget === "≤ $6K" || budget === "$10K-$20K") {
        return "subscription";
      }

      if (
        budget === "$20K-$40K" ||
        budget === "$50K-$60K" ||
        budget === "> $100K"
      ) {
        return "project";
      }
    }

    return null;
  };

  const [modelsOrder] = useState<ModelType[]>(() => {
    const recommended = getRecommendedModel(timeline, budget);
    return recommended === "project"
      ? ["project", "subscription"]
      : ["subscription", "project"];
  });

  const recommended = getRecommendedModel(timeline, budget);

  const handleSelect = (model: ModelType) => {
    if (selectedModel === model) {
      updateForm({ cooperationModel: undefined });
    } else {
      updateForm({ cooperationModel: model });
    }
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
    </div>
  );
};

export default GetInTouchStep3;
