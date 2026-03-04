// GetInTouchStep2.tsx
import { useGetInTouchContext } from "@/context/useGetInTouchContext";
import {Timeline,TimelineOptions,Budget,BudgetOptions} from "@/constants/services"; 
import GetInTouchModalHeader from "./components/Header";
import GetInTouchFormTitle from "./components/FormTitle";
import GetInTouchFormContainer from "./components/FormContainer";
import OptionContainer from "./components/OptionContainer";
import Option from "./components/Option";
import GetInTouchButtonGroup from "./components/ButtonGroup";

export default function ProjectDetailsStep() {
  const { formData, updateForm } = useGetInTouchContext();

  const handleTimelineSelect = (value: Timeline) => {
    updateForm({
      timeline: formData.timeline === value ? "" : value,
    });
  };

  const handleBudgetSelect = (value: Budget) => {
    updateForm({
      budget: formData.budget === value ? "" : value,
    });
  };

  const isValidProjectDetailsSelection = () => {
    return !!formData.timeline && !!formData.budget;
  };

  return (
    <div className="flex flex-col h-full web:gap-[20px] mobile:vw-gap-20">
      <GetInTouchModalHeader title="Project Details" />

      <GetInTouchFormContainer>
        <section>
          <GetInTouchFormTitle title="Expected Timeline*" />
          <OptionContainer>
            {TimelineOptions.map((option) => (
              <Option
                key={option}
                onClick={() => handleTimelineSelect(option)}
                isActive={formData.timeline === option}
              >
                {option}
              </Option>
            ))}
          </OptionContainer>
        </section>

        <section>
          <GetInTouchFormTitle title="Project Budget (USD) *" />
          <OptionContainer>
            {BudgetOptions.map((option) => (
              <Option
                key={option}
                onClick={() => handleBudgetSelect(option)}
                isActive={formData.budget === option}
              >
                {option}
              </Option>
            ))}
          </OptionContainer>
        </section>
      </GetInTouchFormContainer>

      <GetInTouchButtonGroup disabled={!isValidProjectDetailsSelection()} />
    </div>
  );
}
