import classNames from "classnames";

interface OptionProps {
  children: React.ReactNode;
  onClick: () => void;
  isActive: boolean;
}

const Option = (props: OptionProps) => {
  const { children, onClick, isActive } = props;

  return (
    <div
      onClick={onClick}
      className={classNames(
        "relative rounded-full transition-colors cursor-pointer",
        'web:px-[32px] web:py-[14px] web:text-[14px]',
        'mobile:vw-px-32 mobile:vw-py-14 mobile:vw-text-14',
        isActive? " text-white" : " text-white/60",
      )}
    >
      <div className={classNames(
        "absolute inset-0 rounded-[inherit] border-solid transition-colors",
        isActive ? "border-white/60 web:border-[2px] mobile:vw-border-2" : "border-white/20 web:border-[1px] mobile:vw-border-1",
      )} />
      {children}
    </div>
  )
}

export default Option;