import classNames from "classnames";

interface AboutUsCardProps {
  title: string;
  description: string;
  tags: string[];
}

const AboutUsCard = (props: AboutUsCardProps) => {
  const { title, description, tags } = props;

  return (
    <div className={classNames(
      "flex-col border-solid border-white/8",
      'web:p-[20px] web:gap-[16px] web:rounded-[8px] web:border',
      'mobile:vw-px-16 mobile:vw-py-20 mobile:vw-gap-16 mobile:vw-rounded-8 mobile:vw-border-[1.5]',
    )}>
      <div className={classNames(
        "font-alexandria font-medium leading-[120%] text-white/80",
        'web:text-[24px]',
        'mobile:vw-text-20 mobile:vw-leading-24',
      )}>{title}</div>
      <div className={classNames(
        "leading-[150%] text-white/60",
        'web:text-[16px] mobile:vw-text-12',
      )}>{description}</div>
      <div className="flex flex-wrap web:gap-[18px] mobile:vw-gap-8">
        {tags.map(tag => (
          <div
            key={tag}
            className={classNames(
              "border-solid flex-row-center border-white/20 text-white/60",
              'web:text-[12px] web:border web:h-[32px] web:rounded-[100px] web:px-[24px]',
              'mobile:vw-text-10 mobile:vw-border-1 mobile:vw-h-32 mobile:vw-rounded-80 mobile:vw-px-20',
            )}
          >{tag}</div>
        ))}
      </div>
    </div>
  )
}

export default AboutUsCard;