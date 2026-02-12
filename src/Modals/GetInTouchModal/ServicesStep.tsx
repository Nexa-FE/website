import classNames from "classnames";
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
        {isOtherSelected? (
          <section>
            <GetInTouchFormTitle title="Please Specify" />
            <input
              type="text"
              value={formData.otherService || ""}
              onChange={(e) => updateForm({ otherService: e.target.value })}
              placeholder="Briefly describe the service you need"
              className={classNames(
                "w-full bg-transparent border-solid text-white placeholder-white/60 border-white/60",
                "focus:outline-none focus:border-white",
                "transition-colors duration-200",
                'web:h-[48px] web:border-b-[1px] web:text-[16px]',
                "mobile:vw-h-48 mobile:vw-border-b-1 mobile:vw-text-16",
              )}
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
      <GetInTouchButtonGroup />
    </div>
  );
}

export default ServicesStep;