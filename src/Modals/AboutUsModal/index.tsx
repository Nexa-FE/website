import ModalPopup from "@/components/ModalPopup";
import { useModalContext } from "@/context/useModalContext";
import Image from "next/image";
import AvatarImage from "@/assets/images/about-us/avatars.png";
import Button from "@/components/Button";
import AboutUsCard from "./AboutUsCard";
import classNames from "classnames";
import { useEffect, useRef } from "react";

const list = [
  {
    title: "Brand & Visual Team",
    description: "Guardians of your identity.",
    tags: ["Visual", "Typography", "Art Direction"],
  },
  {
    title: "Product & UX Lab",
    description:
      "Transforming complex problems into intuitive, seamless digital experiences.",
    tags: ["Product Design", "Web3 / DApp", "AI", "Landing Page", "Robots"],
  },
  {
    title: "Motion & Media Unit",
    description: "Storytelling in motion.",
    tags: ["3D&2D", "Motion Graphics", "Lottie", "Rive"],
  },
  {
    title: "Engineering & Dev Team",
    description: "Builders of the digital world.",
    tags: ["React / Vue", "AI", "Technical Support"],
  },
];

const AboutUsModal = () => {
  const { isShowAboutUsModal, setIsShowAboutUsModal } = useModalContext();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isShowAboutUsModal) {
      scrollRef.current?.scrollTo({
        top: 0,
      });
    }
  }, [isShowAboutUsModal]);

  return (
    <ModalPopup
      visible={isShowAboutUsModal}
      fitContent
      setVisible={setIsShowAboutUsModal}
    >
      <div className="mobile:vw-px-24">
        <div
          className={classNames(
            "font-alexandria font-medium text-white",
            "web:text-[32px] web:leading-[40px] web:mb-[24px]",
            "mobile:vw-text-20 mobile:vw-leading-24 mobile:vw-mb-24",
          )}
        >
          About Us
        </div>
        <div className="flex-row-center-between">
          <div className="web:w-[300px] web:h-[48px] mobile:vw-w-200 mobile:vw-h-32">
            <Image src={AvatarImage} alt="avatar" width={300} height={48} />
          </div>
          <a href="mailto:hi@nexaideas.com" target="_blank">
            <Button>Join Us</Button>
          </a>
        </div>
      </div>
      <div
        ref={scrollRef}
        className="web:mt-[40px] flex-col web:gap-[20px] mobile:vw-mt-20 mobile:vw-gap-8 mobile:overflow-y-auto mobile:max-h-[60dvh] mobile:vw-px-24 mobile:vw-pb-24 h-[504px] overflow-y-auto"
      >
        {list.map((item) => (
          <AboutUsCard key={item.title} {...item} />
        ))}
      </div>
    </ModalPopup>
  );
};

export default AboutUsModal;
