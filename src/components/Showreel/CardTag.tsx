import classNames from "classnames";
import Link from "next/link";

interface CardTagProps {
  tag: string;
}

const CardTag = (props: CardTagProps) => {
  const { tag } = props;

  return (
    <Link href={`/filter?tag=${tag}`} className={classNames(
      "bg-white/8 text-white/60 border-solid border-transparent duration-300 cursor-pointer font-normal",
      'web:text-[14px] web:leading-[30px] mobile:vw-text-10 mobile:vw-leading-20',
      'web:rounded-[100px] mobile:vw-rounded-100',
      'web:px-[24px] mobile:vw-px-16',
      'web:border mobile:vw-border-1',
      'hover:border-white/60 hover:text-white'
    )}>
      {tag}
    </Link>
  )
}

export default CardTag;