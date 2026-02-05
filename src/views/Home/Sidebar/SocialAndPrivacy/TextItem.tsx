import classNames from "classnames";

interface TextItemProps {
  children: React.ReactNode;
  onClick?: () => void;
}

const TextItem = (props: TextItemProps) => {
  const { children, onClick } = props;

  return (
    <div
      className={classNames(
        'w-fit leading-[24px] flex-shrink-0',
        'opacity-[0.53] hover:opacity-[1] duration-300 cursor-pointer',
      )}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

export default TextItem;