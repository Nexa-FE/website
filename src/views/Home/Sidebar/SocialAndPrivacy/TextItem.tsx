import { useCommonContext } from "@/context/useCommonContext";
import classNames from "classnames";

interface TextItemProps {
  children: React.ReactNode;
  onClick?: () => void;
}

const TextItem = (props: TextItemProps) => {
  const { children, onClick } = props;
  const { isMobile } = useCommonContext();

  return (
    <div
      className={classNames(
        'web:leading-[40px] web:px-[14px]',
        'mobile:vw-leading-56 mobile:vw-text-20 mobile:text-center',
        'opacity-[0.6] hover:opacity-[1] duration-300 cursor-pointer',
        isMobile && 'font-alexandria'
      )}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

export default TextItem;