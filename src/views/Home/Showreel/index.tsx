import { showreels } from "@/constants/showreel";
import HomeShowreelCard from "./Card";

const HomeShowreel = () => {
  return (
    <div className="web-large:flex-1 web-mini:h-[fit-content] overflow-y-auto hide-scrollbar py-[24px] pr-[24px] web-mini:pl-[24px]">
      <div className="flex flex-wrap gap-[20px]">
        {showreels.map((item, index) => (
          <HomeShowreelCard key={item.name} {...item} full={index % 3 === 0} />
        ))}
      </div>
    </div>
  )
}

export default HomeShowreel;