interface OptionContainerProps {
  children: React.ReactNode;
}

const OptionContainer = (props: OptionContainerProps) => {
  const { children } = props;

  return (
    <div className="flex flex-wrap web:gap-[16px] mobile:vw-gap-16">
      {children}
    </div>
  );
};

export default OptionContainer;