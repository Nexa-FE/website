import {  useMemo } from "react";
import { useGetInTouchContext } from "@/context/useGetInTouchContext";
import { Budget, CooperationModel, Timeline } from "@/constants/services";

import CooperationModelCard from "./CooperationModelCard";
import GetInTouchButtonGroup from "../components/ButtonGroup";
import GetInTouchModalHeader from "../components/Header";
import GetInTouchFormContainer from "../components/FormContainer";

const CooperationModelStep = () => {
  const { formData, updateForm } = useGetInTouchContext();

  const selectedModel = formData.cooperationModel;
  const timeline = formData.timeline;
  const budget = formData.budget;

  const getRecommendedModel = (
    timeline?: Timeline,
    budget?: Budget,
  ): CooperationModel | null => {
    if (!timeline) return null;

    switch (timeline) {
      case Timeline.SixPlusMonths:
        return CooperationModel.Subscription;

      case Timeline.LessThan2Weeks:
      case Timeline.OneToThreeMonths:
        return CooperationModel.Project;

      case Timeline.ThreeToSixMonths:
        if (!budget) return null;

        switch (budget) {
          case Budget.UpTo6K:
          case Budget.TenToTwentyK:
            return CooperationModel.Subscription;

          case Budget.TwentyToFortyK:
          case Budget.FiftyToSixtyK:
          case Budget.Over100K:
            return CooperationModel.Project;

          default:
            return null;
        }

      default:
        return null;
    }
  };

  const recommended = useMemo(() => {
    return getRecommendedModel(timeline as Timeline, budget as Budget)
  }, [timeline, budget]);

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
    <div className="flex-col h-full web:gap-[20px] mobile:vw-gap-20">
      <GetInTouchModalHeader title="Cooperation Models" />

      <GetInTouchFormContainer>
        {modelsOrder.map((modelType) => (
          <CooperationModelCard
            key={modelType}
            modelType={modelType}
            isRecommended={recommended === modelType}
            selectedModel={selectedModel}
            onSelect={() => handleSelect(modelType)}
          />
        ))}
      </GetInTouchFormContainer>

      <GetInTouchButtonGroup />
    </div>
  );
};

export default CooperationModelStep;
