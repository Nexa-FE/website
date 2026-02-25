import Scrollbar from "@/components/Scrollbar";

interface GetInTouchFormContainerProps {
  children: React.ReactNode;
}

const GetInTouchFormContainer = (props: GetInTouchFormContainerProps) => {
  const { children } = props;

  return (
    <Scrollbar className="web:flex-1 mobile:vw-space-y-32 web:space-y-[32px] mobile:h-[60dvh] overflow-auto">
      {children}
    </Scrollbar>
  )
}

export default GetInTouchFormContainer;