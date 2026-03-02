import ClientsSection from "./ClientsSection";

const ClientScroll = () => {
  return (
    <div className="relative mobile:w-full overflow-hidden">
       <div className="web:h-[48px] mobile:vw-h-32 w-full overflow-hidden relative px-1"
          style={{
              maskImage: 'linear-gradient(90deg, transparent 0%, black 2%, black 98%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 2%, black 98%, transparent 100%)',
        }}>
        <div className="absolute top-0 left-0 web:w-[80px] mobile:vw-w-56 h-full bg-[linear-gradient(90deg,#000000_50%,rgba(0,0,0,0)_100%)] z-[3]" />
          <div className="client-scroll-animation w-fit opacity-40 flex"
          >
          <ClientsSection prefix="first" />
          <ClientsSection prefix="second" />
          </div>
        <div className="absolute top-0 right-0 web:w-[80px] mobile:vw-w-56 h-full bg-[linear-gradient(270deg,#000000_50%,rgba(0,0,0,0)_100%)] z-[3]" />
        </div>
    </div>
  )
}

export default ClientScroll;