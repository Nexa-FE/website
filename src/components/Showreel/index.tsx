import { ShowreelCardProps } from "@/constants/showreel";
import ShowreelCard from "./Card";
import { useMemo } from "react";
import NoDataSvg from "@/assets/images/showreel/no-data.svg";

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
        <div className="h-full flex-col-center web:gap-[12px] mobile:vw-gap-12">
          <div className="web:w-[64px] web:h-[64px] mobile:vw-size-64">
            <NoDataSvg />
          </div>
          <div className="web:text-[14px] mobile:vw-text-14 leading-[150%] text-white/60">No data available.</div>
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