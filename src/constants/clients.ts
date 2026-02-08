import OpenMindImage from '@/assets/images/client/OpenMind.png'
import NAVIImage from '@/assets/images/client/NAVI.png'
import RateXImage from '@/assets/images/client/RateX.png'
import GradientImage from '@/assets/images/client/Gradient.png'
import HiIoTImage from '@/assets/images/client/HiIoT.png'
import PanecoImage from '@/assets/images/client/Paneco.png'
import RedactedImage from '@/assets/images/client/Redacted.png'
import SpaceagriImage from '@/assets/images/client/Spaceagri.png'
import ListaDAOImage from '@/assets/images/client/ListaDAO.png'
import DoubleImage from '@/assets/images/client/Double.png'
import ZOImage from '@/assets/images/client/ZO.png'
import FabricFoundationImage from '@/assets/images/client/FabricFoundation.png'
import { StaticImageData } from 'next/image'

export interface ClientItemType {
  name: string
  image: StaticImageData
  width: number
  mobileWidth: string
}

interface ClientItemInput {
  name: string
  image: StaticImageData
  width: number
}

const getMobileWidth = (width: number) => `${(width / 1.5 / 375) * 100}vw`

function createClient(input: ClientItemInput): ClientItemType {
  return {
    ...input,
    mobileWidth: getMobileWidth(input.width),
  }
}

const rawClients: ClientItemInput[] = [
  { name: 'OpenMind', image: OpenMindImage, width: 133 },
  { name: 'NAVI', image: NAVIImage, width: 115 },
  { name: 'RateX', image: RateXImage, width: 109 },
  { name: 'Gradient', image: GradientImage, width: 137 },
  { name: 'HiIoT', image: HiIoTImage, width: 98 },
  { name: 'Paneco', image: PanecoImage, width: 147 },
  { name: 'Redacted', image: RedactedImage, width: 149 },
  { name: 'Spaceagri', image: SpaceagriImage, width: 121 },
  { name: 'ListaDAO', image: ListaDAOImage, width: 149 },
  { name: 'Double', image: DoubleImage, width: 138 },
  { name: 'ZO', image: ZOImage, width: 87 },
  { name: 'FabricFoundation', image: FabricFoundationImage, width: 110 },
]

const clients: ClientItemType[] = rawClients.map(createClient)

export default clients
