import classNames from "classnames";
import { useEffect, useState } from "react";

const ImageLoader = ({ src, alt, className }: { src: string, alt: string, className?: string }) => {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [removePlaceholder, setRemovePlaceholder] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      setImage(img);
      setTimeout(() => {
        setRemovePlaceholder(true);
      }, 500)
    }
  }, [src]);

  return (
    <>
      {image && (
        <img src={image.src} alt={alt} className={classNames(className, 'fadeIn')} />
      )}
      {!removePlaceholder&& (
        <div
          className={classNames(
            "w-full h-full bg-[white]/4 border border-[white]/10 rounded-[16px]",
            {
              'opacity-0 duration-300': image,
            }
          )}
        />
      )}
    </>
  )
}

export default ImageLoader;