import { useEffect, useMemo, useState } from "react";
import LogoSvg from '@/assets/images/common/logo.svg'
import classNames from "classnames";
import CardTag from "./CardTag";
import { ShowreelCardProps } from "@/constants/showreel";
import { useCommonContext } from "@/context/useCommonContext";
import { mvw } from "@/lib";

const ShowreelCard = (props: ShowreelCardProps) => {
  const { image, name, tags, size } = props;
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const { isMobile } = useCommonContext()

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

  const cardStyles = useMemo(() => {
    if (size === 'large') {
      return {}
    }
    if (isMobile) {
      return {
        maxWidth: `calc((100% - ${mvw(4)}) / 2)`
      }
    }
    return {
      maxWidth: `calc((100% - 20px) / 2)`
    }
  }, [size, isMobile]);

  return (
    <div className={classNames(
      size === 'large' ? 'w-full aspect-[3/2]' : 'flex-1 aspect-[3/4] min-w-[45%]',
      'bg-white/4 web:rounded-[16px] mobile:vw-rounded-4 relative group overflow-hidden',
    )} style={cardStyles}>
      
      {imageLoaded? (
        <img src={imageUrl}/>
      ) : (
        <>
          <div className="web:border mobile:vw-border-1 border-solid border-white/10 absolute inset-0 rounded-[inherit] z-[2]" />
          <div className="w-full h-full flex-row-center px-[32px]">
            <div className="showreel-card-min:w-[197px] showreel-card-min:h-[16px] opacity-[0.08] w-[246px] h-[20px]">
              <LogoSvg />
            </div>
          </div>
        </>
      )}
      <div className={classNames(
        "absolute z-[3] inset-0 web:p-[20px] web:py-[24px] mobile:vw-p-10 flex items-end",
        'bg-[linear-gradient(180deg,rgba(24,24,24,0)_32.07%,#181818_78.62%)]',
        'opacity-0 group-hover:opacity-100 duration-300'
      )}>
        <div className="relative duration-300 translate-y-[100%] group-hover:translate-y-0">
          <div className="web:text-[32px] web:leading-[40px] mobile:vw-text-18 mobile:vw-leading-22 font-alexandria">{name}</div>
          <div className="flex flex-wrap web:gap-[12px] web:mt-[12px] mobile:vw-gap-6 mobile:vw-mt-6">
            {tags.map((tag) => (
              <CardTag key={tag} tag={tag} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShowreelCard;