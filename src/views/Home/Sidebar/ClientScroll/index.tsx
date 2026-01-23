import ClientsSection from "./ClientsSection";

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

export default ClientScroll;