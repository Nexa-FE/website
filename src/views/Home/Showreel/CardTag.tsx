import classNames from "classnames";

interface CardTagProps {
  tag: string;
}

const CardTag = (props: CardTagProps) => {
  const { tag } = props;
  return (
    <div className={classNames(
      // 'backdrop-blur-[32px]',
      "bg-white/6 text-white/60",
      'text-[14px] leading-[32px] rounded-[100px] px-[24px]'
    )}>
      {tag}
    </div>
  )
}

export default CardTag;