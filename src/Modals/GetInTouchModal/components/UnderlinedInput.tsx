import React from "react";
import classNames from "classnames";

interface UnderlinedInputProps {
  type?: string;
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;

  /** 是否有值（控制border变白） */
  hasValue?: boolean;

  /** 是否错误状态 */
  error?: boolean;

  /** 是否显示右侧错误图标 */
  showErrorIcon?: boolean;
  ErrorIcon?: React.ComponentType<{ className?: string }>;

  className?: string;
}

const UnderlinedInput: React.FC<UnderlinedInputProps> = ({
  type = "text",
  value = "",
  placeholder,
  onChange,
  hasValue,
  error,
  showErrorIcon,
  ErrorIcon,
  className,
}) => {
  const borderStyle = () => {
    if (error) return "border-[#FB3748]";
    if (hasValue) return "border-white";
    return "border-white/60 focus:border-white";
  };

  return (
    <div className="relative">
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
        className={classNames(
          "w-full bg-transparent web:border-b-[1px] mobile:vw-border-b-1",
          "border-solid text-white placeholder-white/60",
          "focus:outline-none web:py-[12px] mobile:vw-py-12",
          "web:text-[16px] mobile:vw-text-16 leading-[150%]",
          "transition-colors duration-200",
          borderStyle(),
          className,
        )}
      />

      {showErrorIcon && ErrorIcon && (
        <span className="absolute right-0 web:top-[20px] mobile:vw-t-20  web:w-[12px] web:h-[12px] mobile:vw-w-12 mobile:vw-h-12">
          <ErrorIcon/>
        </span>
      )}
    </div>
  );
};

export default UnderlinedInput;
