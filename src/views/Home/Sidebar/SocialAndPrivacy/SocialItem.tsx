import classNames from "classnames";
import Link from "next/link";
import { useMemo } from "react";
import LinkedInSvg from '@/assets/images/social/linkedIn.svg'
import TwitterSvg from '@/assets/images/social/twitter.svg'
import DribbbleSvg from '@/assets/images/social/dribbble.svg'
import BehanceSvg from '@/assets/images/social/behance.svg'

interface SocialItemProps {
  type: 'linkedIn' | 'twitter' | 'dribbble' | 'behance';
  onClick?: () => void;
}

const SocialLink = {
  linkedIn: 'https://www.linkedin.com/company/nexaideas',
  twitter: 'https://x.com/Nexaideas',
  dribbble: 'https://dribbble.com/Nexaideas',
  behance: 'https://www.behance.net/nexaideascs',
}

const SocialItem = (props: SocialItemProps) => {
  const { type, onClick } = props;

  const href = useMemo(() => {
    return SocialLink[type];
  }, [type]);

  const SocialIcon = useMemo(() => {
    switch (type) {
      case 'linkedIn':
        return <LinkedInSvg />;
      case 'twitter':
        return <TwitterSvg />;
      case 'dribbble':
        return <DribbbleSvg />;
      case 'behance':
        return <BehanceSvg />;
    }
  }, [type]);

  return (
    <Link
      className={classNames(
        'web:w-[24px] web:h-[24px] flex-row-center flex-shrink-0',
        'mobile:vw-w-24 mobile:vw-h-24',
        'opacity-[0.53] hover:opacity-[1] duration-300 cursor-pointer',
      )}
      href={href}
      target="_blank"
      onClick={onClick}
    >
      { SocialIcon }
    </Link>
  )
}

export default SocialItem;