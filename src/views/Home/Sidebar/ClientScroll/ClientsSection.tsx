import ImageLoader from "@/components/ImageLoader";
import clients from "@/constants/clients";
import { useCommonContext } from "@/context/useCommonContext";
import classNames from "classnames";

const ClientsSection = ({ prefix }: { prefix: string }) => {
  const { isMobile } = useCommonContext();

  return (
    <div className={classNames(
      "flex w-fit flex-shrink-0",
      'web:gap-[48px] mobile:vw-gap-32 web:px-[24px] mobile:vw-px-16',
    )}>
      {clients.map((client) => (
        <div
          key={`${prefix}-${client.name}`}
          className="web:h-[48px] mobile:vw-h-32 flex-shrink-0"
          style={{
            width: isMobile? client.mobileWidth : client.width
          }}
        >
          <ImageLoader src={client.image.src} alt={client.name} />
        </div>
      ))}
    </div>
  )
}

export default ClientsSection;