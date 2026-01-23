import ImageLoader from "@/components/ImageLoader";
import clients from "@/constants/clients";

const ClientScroll = () => {
  return (
    <div className="h-[48px] w-full overflow-hidden relative">
      <div className="absolute top-[0] left-[0] w-[80px] h-full bg-[linear-gradient(90deg,#000000_50%,rgba(0,0,0,0)_100%)] z-[2]" />
      <div className="client-scroll-animation w-fit opacity-40 flex">
        <ClientsSection prefix="first" />
        <ClientsSection prefix="second" />
      </div>
      <div className="absolute top-[0] right-[0] w-[80px] h-full bg-[linear-gradient(270deg,#000000_50%,rgba(0,0,0,0)_100%)] z-[2]" />
    </div>
  )
}


const ClientsSection = ({ prefix }: { prefix: string }) => {
  return (
    <div className="flex w-fit gap-[48px] px-[24px] flex-shrink-0">
      {clients.map((client) => (
        <div key={`${prefix}-${client.name}`} className="h-[48px] flex-shrink-0" style={{ width: client.width }}>
          <ImageLoader src={client.image.src} alt={client.name} />
        </div>
      ))}
    </div>
  )
}

export default ClientScroll;