import Option from "./components/Option";
import { useGetInTouchContext } from "@/context/useGetInTouchContext";
import { Services, ServicesList, ServicesOptions } from "@/constants/services";
import GetInTouchModalHeader from "./components/Header";
import GetInTouchFormTitle from "./components/FormTitle";
import OptionContainer from "./components/OptionContainer";
import { useMemo } from "react";
import GetInTouchCheckbox from "./components/Checkbox";
import GetInTouchButtonGroup from "./components/ButtonGroup";
import GetInTouchFormContainer from "./components/FormContainer";
import UnderlineInput from "./components/UnderlinedInput";

const ServicesStep = () => {
  const { formData, updateForm } = useGetInTouchContext();

  const isOtherSelected = useMemo(() => {
    return formData.services === Services.Other
  }, [formData.services])
  
  const optionList = useMemo(() => {
    if (formData.services === Services.Other) {
      return []
    }
    return ServicesOptions[formData.services]
  }, [formData.services])

  const toggleService = (services: Services) => {
    updateForm({ services });
  };

  const toggleOption = (value: string) => {
    if (formData.options.includes(value)) {
      updateForm({ options: formData.options.filter((v) => v !== value) });
    } else {
      updateForm({ options: [...formData.options, value] });
    }
  };
  const hasValue = (value?: string) => !!value?.trim();
  const isValidServiceSelection = () => {
    const services = formData.services ?? [];

    if (services.length === 0) return false;

    const isOtherSelected = services.includes("Other");

    if (!isOtherSelected) return true;

    return !!formData.otherService?.trim();
  };


  return (
    <div className="flex-col h-full web:gap-[20px] mobile:vw-gap-20">
      <GetInTouchModalHeader title="What do you need?" />
      <GetInTouchFormContainer>
        <section>
          <GetInTouchFormTitle title="Services*" />
          <OptionContainer>
            {ServicesList.map((item) => (
              <Option
                key={item}
                onClick={() => toggleService(item)}
                isActive={formData.services === item}
              >
                {item}
              </Option>
            ))}
          </OptionContainer>
        </section>
        {isOtherSelected ? (
          <section>
            <GetInTouchFormTitle title="Please Specify" />
            <UnderlineInput
              value={formData.otherService}
              placeholder="Briefly describe the service you need"
              onChange={(val) => updateForm({ otherService: val })}
              hasValue={hasValue(formData.otherService)}
            />
          </section>
        ) : (
          <section>
            <GetInTouchFormTitle title="Options" />
            <OptionContainer>
              {optionList.map((item) => (
                <Option
                  key={item.value}
                  onClick={() => toggleOption(item.value)}
                  isActive={formData.options.includes(item.value)}
                >
                  {item.label}
                </Option>
              ))}
            </OptionContainer>
          </section>
        )}
        <section>
          <GetInTouchCheckbox
            title="Need Development?"
            checked={formData.needDevelopment}
            onChange={(checked) => updateForm({ needDevelopment: checked })}
          />
        </section>
      </GetInTouchFormContainer>
      <GetInTouchButtonGroup disabled={!isValidServiceSelection()} />
    </div>
  );
}

export default ServicesStep;