import { ShowreelCardProps } from "@/constants/showreel";
import ShowreelCard from "./Card";
import { useMemo } from "react";

interface ShowreelProps {
  showreels: ShowreelCardProps[];
}

const Showreel = (props: ShowreelProps) => {
  const { showreels } = props;

  const isEmpty = useMemo(() => {
    return showreels.length === 0;
  }, [showreels]);

  return (
    <div className="web:flex-1 overflow-y-auto hide-scrollbar web:py-[24px] web:pr-[24px] web-mini:pl-[24px] mobile:vw-pt-48 mobile:vw-pb-24 mobile:vw-px-10">
      {isEmpty ? (
        <div className="flex-1 flex-row-center-center">
          <div className="text-[16px] font-medium text-white/60">No results found</div>
        </div>
      ) : (
        <div className="flex flex-wrap web:gap-[20px] mobile:vw-gap-4">
          {showreels.map((item, index) => (
            <ShowreelCard key={item.name + index} {...item} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Showreel;