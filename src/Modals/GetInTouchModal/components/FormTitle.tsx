interface GetInTouchFormTitleProps {
  title: string;
}

const GetInTouchFormTitle = (props: GetInTouchFormTitleProps) => {
  const { title } = props;
  
  return (
    <div className="text-white/60 web:text-[16px] mobile:vw-text-16 web:font-[500] leading-[150%] web:mb-[16px] mobile:vw-mb-16">
      {title}
    </div>
  );
};

export default GetInTouchFormTitle;