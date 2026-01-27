import { StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import LogoSvg from '@/assets/images/common/logo.svg'
import classNames from "classnames";
import CardTag from "./CardTag";

interface HomeShowreelCardProps {
  image: StaticImageData;
  full?: boolean;
  name: string;
  tags: string[];
}

const HomeShowreelCard = (props: HomeShowreelCardProps) => {
  const { image, full, name, tags } = props;
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    if (image) {
      const img = new Image();
      img.src = image.src;
      img.onload = () => {
        setImageLoaded(true);
        setImageUrl(image.src);
      };
    }
  }, [image])


  return (
    <div className={classNames(
      full? 'w-full aspect-[16/9]' : 'flex-1 aspect-[1/1]',
      'bg-white/4 rounded-[16px] relative group overflow-hidden',
    )}>
      <div className="border border-solid border-white/10 absolute inset-0 rounded-[inherit] z-[2]" />
      {imageLoaded? (
        <img src={imageUrl}/>
      ) : (
        <div className="w-full h-full flex-row-center px-[32px]">
          <div className="showreel-card-min:w-[197px] showreel-card-min:h-[16px] opacity-[0.08] w-[246px] h-[20px]">
            <LogoSvg />
          </div>
        </div>
      )}
      <div className={classNames(
        "absolute left-0 right-0 bottom-0 px-[20px] pb-[20px]",
        ' opacity-0 group-hover:opacity-100 duration-300 translate-y-[100%] group-hover:translate-y-0'
      )}>
        <div className="text-[32px] leading-[42px]">{name}</div>
        <div className="flex gap-[12px] mt-[12px]">
          {tags.map((tag) => (
            <CardTag key={tag} tag={tag} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default HomeShowreelCard;