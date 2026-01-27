import classNames from "classnames";
import Link from "next/link";

interface SocialItemProps {
  children: React.ReactNode;
  href: string;
}

const SocialItem = (props: SocialItemProps) => {
  const { children, href } = props;

  return (
    <Link
      className={classNames(
        'w-[24px] h-[24px] flex-row-center flex-shrink-0',
        'opacity-[0.53] hover:opacity-[1] duration-300 cursor-pointer',
      )}
      href={href}
      target="_blank"
    >
      {children}
    </Link>
  )
}

export default SocialItem;