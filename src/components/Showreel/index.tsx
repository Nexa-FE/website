import { ShowreelCardProps } from "@/constants/showreel";
import ShowreelCard from "./Card";

interface ShowreelProps {
  showreels: ShowreelCardProps[];
}

const Showreel = (props: ShowreelProps) => {
  const { showreels } = props;

  return (
    <div className="web-large:flex-1 web-mini:h-[fit-content] overflow-y-auto hide-scrollbar web:py-[24px] web:pr-[24px] web-mini:pl-[24px] mobile:vw-pt-48 mobile:vw-pb-24 mobile:vw-px-10">
      <div className="flex flex-wrap web:gap-[20px] mobile:vw-gap-4">
        {showreels.map((item, index) => (
          <ShowreelCard key={item.name + index} {...item} />
        ))}
      </div>
    </div>
  )
}

export default Showreel;