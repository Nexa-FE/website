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
        "relative rounded-full text-[14px] box-border border-solid transition-colors cursor-pointer",
        'web:px-[32px] web:py-[14px] mobile:vw-px-24 mobile:vw-py-14',
        isActive? " text-white" : " text-white/60",
      )}
    >
      <div className={classNames(
        "absolute inset-0 rounded-[inherit] border-solid transition-colors",
        isActive ? "border-white/60 border-[2px]" : "border-white/20 border-[1px]",
      )} />
      {children}
    </div>
  )
}

export default Option;