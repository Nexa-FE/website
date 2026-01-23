import ImageLoader from "@/components/ImageLoader";
import clients from "@/constants/clients";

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

export default ClientsSection;