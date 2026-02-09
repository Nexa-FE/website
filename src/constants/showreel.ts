import RedactedAirwaysImage from '@/assets/images/showreel/redacted-airways.png'
import RedactedTgeClaimImage from '@/assets/images/showreel/redacted-tge-claim.png'
import RedactedTgeStakeImage from '@/assets/images/showreel/redacted-tge-stake.png'
import RedactedTgeImage from '@/assets/images/showreel/redacted-tge.png'
import NAVIBrand1Image from '@/assets/images/showreel/navi-brand-1.png'
import NAVIBrand2Image from '@/assets/images/showreel/navi-brand-2.png'
import NAVIGraphicsImage from '@/assets/images/showreel/navi-graphics.png'
import NAVIUIImage from '@/assets/images/showreel/navi-ui.png'
import IVANAIImage from '@/assets/images/showreel/ivan-ai.png'
import OpenmindImage from '@/assets/images/showreel/openmind.png'
import OpenmindBadgesImage from '@/assets/images/showreel/openmind-badges.png'
import OpenmindAppImage from '@/assets/images/showreel/openmind-app.png'
import FabricFoundationImage from '@/assets/images/showreel/fabric-foundation.png'
import FabricFoundationUIImage from '@/assets/images/showreel/fabric-foundation-ui.png'
import JirasanImage from '@/assets/images/showreel/jirasan.png'
import RateXImage from '@/assets/images/showreel/rate-x.png'
import RateXMascotImage from '@/assets/images/showreel/rate-x-mascot.png'
import GradientImage from '@/assets/images/showreel/gradient.png'
import ZOImage from '@/assets/images/showreel/zo.png'
import GradientDashboardImage from '@/assets/images/showreel/gradient-dashboard.png'
import PanecoImage from '@/assets/images/showreel/paneco.png'
import MooncakeUIImage from '@/assets/images/showreel/mooncake-ui.png'
import MooncakeBrandImage from '@/assets/images/showreel/mooncake-brand.png'
import MoolahImage from '@/assets/images/showreel/moolah.png'
import SpaceAgriImage from '@/assets/images/showreel/space-agri.png'
import HiIoTImage from '@/assets/images/showreel/HiIoT.png'
import { StaticImageData } from 'next/image'

export interface ShowreelCardProps {
  image: StaticImageData;
  name: string;
  tags: string[];
  size: 'small' | 'large';
}

export const showreels: ShowreelCardProps[] = [
  {
    name: 'Redacted-Airways',
    image: RedactedAirwaysImage,
    tags: ['UI/UX', 'Motion', 'Crypto'],
    size: 'large',
  },
  {
    name: 'Redacted-TGE',
    image: RedactedTgeClaimImage,
    tags: ['UI/UX', 'Crypto', 'Finance'],
    size: 'small',
  },
  {
    name: 'Redacted-TGE',
    image: RedactedTgeStakeImage,
    tags: ['UI/UX', 'Crypto', 'Finance'],
    size: 'small',
  },
  {
    name: 'Redacted-TGE',
    image: RedactedTgeImage,
    tags: ['UI/UX', 'Crypto', 'Finance', '3D'],
    size: 'large',
  },
  {
    name: 'NAVI Brand',
    image: NAVIBrand1Image,
    tags: ['Brand', 'Social', 'Graphics', '3D'],
    size: 'small',
  },
  {
    name: 'NAVI Brand',
    image: NAVIBrand2Image,
    tags: ['Brand', 'Social', 'Graphics'],
    size: 'small',
  },
  {
    name: 'NAVI Graphics',
    image: NAVIGraphicsImage,
    tags: ['Brand', 'Social', 'Graphics', '3D'],
    size: 'small',
  },
  {
    name: 'NAVI UI',
    image: NAVIUIImage,
    tags: ['UI/UX', 'Crypto', 'Finance'],
    size: 'small',
  },
  {
    name: 'IVAN AI',
    image: IVANAIImage,
    tags: ['Brand', 'Crypto', 'AI'],
    size: 'large',
  },
  {
    name: 'Openmind',
    image: OpenmindImage,
    tags: ['UI/UX', 'Robots', 'AI'],
    size: 'large',
  },
  {
    name: 'Openmind Badges',
    image: OpenmindBadgesImage,
    tags: ['UI/UX', 'Graphics', 'Robots', 'AI'],
    size: 'small',
  },
  {
    name: 'Fabric Foundation',
    image: FabricFoundationImage,
    tags: ['Brand', 'Robots', 'AI'],
    size: 'small',
  },
  {
    name: 'Openmind App',
    image: OpenmindAppImage,
    tags: ['UI/UX', 'Robots', 'AI'],
    size: 'large',
  },
  {
    name: 'Fabric Foundation UI',
    image: FabricFoundationUIImage,
    tags: ['UI/UX', 'Robots', 'AI'],
    size: 'large',
  },
  {
    name: 'Jirasan',
    image: JirasanImage,
    tags: ['UI/UX', 'Crypto'],
    size: 'large',
  },
  {
    name: 'RateX',
    image: RateXImage,
    tags: ['UI/UX', 'Crypto', 'Finance'],
    size: 'small',
  },
  {
    name: 'RateX mascot',
    image: RateXMascotImage,
    tags: ['Brand', 'Social', 'Graphics'],
    size: 'small',
  },
  {
    name: 'Gradient',
    image: GradientImage,
    tags: ['Brand', 'Social', 'AI'],
    size: 'small',
  },
  {
    name: 'ZO',
    image: ZOImage,
    tags: ['Brand', 'Crypto'],
    size: 'small',
  },
  {
    name: 'Gradient Dashboard',
    image: GradientDashboardImage,
    tags: ['UI/UX', 'Motion', 'Network', '3D'],
    size: 'large',
  },
  {
    name: 'Paneco',
    image: PanecoImage,
    tags: ['Energy', 'Motion', '3D'],
    size: 'large',
  },
  {
    name: 'Mooncake UI',
    image: MooncakeUIImage,
    tags: ['UI/UX', 'Crypto', 'Finance'],
    size: 'small',
  },
  {
    name: 'Mooncake Brand',
    image: MooncakeBrandImage,
    tags: ['Brand', 'Crypto', 'Social'],
    size: 'small',
  },
  {
    name: 'Moolah',
    image: MoolahImage,
    tags: ['Brand', 'Crypto', 'Graphics'],
    size: 'large',
  },
  {
    name: 'SpaceAgri',
    image: SpaceAgriImage,
    tags: ['UI/UX', 'Brand', 'Crypto'],
    size: 'small',
  },
  {
    name: 'HiIoT',
    image: HiIoTImage,
    tags: ['UI/UX', 'Brand', 'Crypto', 'Graphics'],
    size: 'small',
  },
]

export interface FilterTagItemType {
  name: string;
  count: number;
}