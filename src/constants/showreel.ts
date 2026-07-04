import OpenmindImage from '@/assets/images/showreel/openmind.png'
import FabriGoundationImgage from '@/assets/images/showreel/fabric-foundation.png'
import FabricFoundationLogo1Image from '@/assets/images/showreel/fabric-foundation-logo1.png'
import FabricFoundationLogo2Image  from '@/assets/images/showreel/fabric-foundation-logo2.png'
import OpenmindDashboardImage from '@/assets/images/showreel/openmind-dashboard.png'
import OpenmindAppImage from '@/assets/images/showreel/openmind-app.png'
import UIDesign1Image from '@/assets/images/showreel/ui-design1.png'
import UIDesign2Image from '@/assets/images/showreel/ui-design2.png'
import OpenmindUI2Image from '@/assets/images/showreel/openmind-ui2.png'
import UIDesign3Image from '@/assets/images/showreel/ui-design3.png'
import UIDesign4Image from '@/assets/images/showreel/ui-design4.png'
import NaviRobotImage from '@/assets/images/showreel/navi-robot.png'
import NaviLogo3DImage from '@/assets/images/showreel/navi-logo-3d.png'
import NaviUIImage from '@/assets/images/showreel/navi-ui.png'
import NaviLogoImage from '@/assets/images/showreel/navi-logo.png'
import NaviMetalNumberImage from '@/assets/images/showreel/navi-metal-number.png'
import NaviMetalImage from '@/assets/images/showreel/navi-metal.png'
import AstrosSwapUIImage from '@/assets/images/showreel/astros-swap-ui.png'
import AstrosSwapMockupImage from '@/assets/images/showreel/astros-swap-mockup.png'
import SpaceagriImage from '@/assets/images/showreel/spaceagri.png'
import SpaceagriClothImage from '@/assets/images/showreel/spaceagri-cloth.png'
import SpaceagriMockupImage from '@/assets/images/showreel/spaceagri-mockup.png'
import ListaDAOImage from '@/assets/images/showreel/lista-dao.png'
import CrediaLayerImage from '@/assets/images/showreel/credia-layer.png'
import GradientImage from '@/assets/images/showreel/gradient.png'
import Gradient1Image from '@/assets/images/showreel/gradient1.png'
import Gradient2Image from '@/assets/images/showreel/gradient2.png'
import GradientUIImage from '@/assets/images/showreel/gradient-ui.png'
import RateXTokenImage from '@/assets/images/showreel/rate-x-token.png'
import RateXUIImage from '@/assets/images/showreel/rate-x-ui.png'
import PanecoBgImage from '@/assets/images/showreel/paneco-bg.png'
import MooncakeMockupImage from '@/assets/images/showreel/mooncake-mockup.png'
import MooncakeImage from '@/assets/images/showreel/mooncake.png'
import RedactedBgImage from '@/assets/images/showreel/redacted-bg.png'
import BitsotaLogoImage from '@/assets/images/showreel/bitsota-logo.png'
import BitsotaCardImage from '@/assets/images/showreel/bitsota-card.png'
import BitsotaImage from '@/assets/images/showreel/bitsota.png'
import JirasanImage from '@/assets/images/showreel/jirasan.png'
import RedactedWebImage from '@/assets/images/showreel/redacted-web.png'
import HilotHftImage from '@/assets/images/showreel/hilot-nft.png'
import ZOImage from '@/assets/images/showreel/zo-logo.png'
import PixlImage from '@/assets/images/showreel/pixl.png'
import TradoorUIImage from '@/assets/images/showreel/tradoor-ui.png'
import { StaticImageData } from 'next/image'

export interface ShowreelCardProps {
  image: StaticImageData;
  name: string;
  tags: string[];
  size: 'small' | 'large';
}

export const showreels: ShowreelCardProps[] = [
  {
    name: 'OpenMind',
    image: OpenmindImage,
    tags: ['Video', '3D', 'Animation','AI'],
    size: 'large',
  },
  {
    name: 'Fabric Foundation',
    image: FabriGoundationImgage,
    tags: ['Brand', 'Graphics', 'LOGO'],
    size: 'large',
  },
  {
    name: 'Fabric Foundation',
    image: FabricFoundationLogo1Image,
    tags: ['Brand', 'Graphics', 'LOGO'],
    size: 'small',
  },
  {
    name: 'Fabric Foundation',
    image: FabricFoundationLogo2Image,
    tags: ['Brand', 'Graphics', 'LOGO'],
    size: 'small',
  },
  {
    name: 'OpenMind Dashboard',
    image: OpenmindDashboardImage,
    tags: ['UI/UX', 'Robots', 'AI', 'Product Design'],
    size: 'large',
  },
  {
    name: 'OpenMind App',
    image: OpenmindAppImage,
    tags: ['UI/UX', 'Robots', 'AI'],
    size: 'large',
  },
  {
    name: 'UI/UX Design',
    image: UIDesign1Image,
    tags: ['Social', 'UI/UX', 'Robots', 'AI'],
    size: 'small',
  },
  {
    name: 'UI/UX Design',
    image: UIDesign2Image,
    tags: ['Social', 'UI/UX', 'Robots', 'AI'],
    size: 'small',
  },
  {
    name: 'Fabric Foundation UI',
    image: OpenmindUI2Image,
    tags: ['UI/UX', 'Robots', 'AI'],
    size: 'large',
  },
  {
    name: 'UI/UX Design',
    image: UIDesign3Image,
    tags: ['Social','UI/UX', 'Robots', 'AI'],
    size: 'small',
  },
  {
    name: 'UI/UX Design',
    image: UIDesign4Image,
    tags: ['Social','UI/UX', 'Robots', 'AI'],
    size: 'small',
  },
  {
    name: 'NAVI Brand',
    image: NaviRobotImage,
    tags: ['Brand', 'Social', 'Finance'],
    size: 'large',
  },
  {
    name: 'NAVI Brand',
    image: NaviLogo3DImage,
    tags: ['Brand', 'Social', 'Graphics','3D'],
    size: 'small',
  },
  {
    name: 'NAVI Brand',
    image: NaviUIImage,
    tags: ['Brand', 'Social', 'Graphics'],
    size: 'small',
  },
  {
    name: 'NAVI',
    image: NaviLogoImage,
    tags: ['Brand', 'Social', 'Graphics', 'Animation'],
    size: 'large',
  },
  {
    name: 'NAVI',
    image: NaviMetalNumberImage,
    tags: ['Brand', 'Social', 'Graphics', '3D'],
    size: 'small',
  },
  {
    name: 'NAVI ',
    image: NaviMetalImage,
    tags: ['3D', 'Crypto', 'Finance'],
    size: 'small',
  },
  {
    name: 'ASTROS',
    image: AstrosSwapUIImage,
    tags: ['UI/UX', 'Finance', 'Web3','Crypto'],
    size: 'small',
  },
  {
    name: 'ASTROS',
    image: AstrosSwapMockupImage,
    tags: ['UI/UX', 'Finance', 'Web3','Crypto'],
    size: 'small',
  },
  {
    name: 'SpaceAgri ',
    image: SpaceagriImage,
    tags: ['Brand', 'Social', 'Web3', 'RWA'],
    size: 'large',
  },
  {
    name: 'SpaceAgri',
    image: SpaceagriClothImage,
    tags: ['Brand', 'Social', 'Logo'],
    size: 'small',
  },
  {
    name: 'SpaceAgri',
    image: SpaceagriMockupImage,
    tags: ['Brand', 'Social', 'Web3'],
    size: 'small',
  },
  {
    name: 'Lista DAO',
    image: ListaDAOImage,
    tags: ['IP', 'Social', 'Brand','illustration'],
    size: 'large',
  },
  {
    name: 'Credia',
    image: CrediaLayerImage,
    tags: ['UI/UX', 'Web', 'Network','3D'],
    size: 'large',
  },
  {
    name: 'Gradient',
    image: GradientImage,
    tags: ['Social', 'Graphics', 'Brand'],
    size: 'large',
  },
  {
    name: 'Gradient',
    image: Gradient1Image,
    tags: ['Social', 'Graphics', 'Brand'],
    size: 'small',
  },
  {
    name: 'Double',
    image: Gradient2Image,
    tags: ['UI/UX', '3D', 'Web3'],
    size: 'small',
  },
  {
    name: 'Gradient',
    image: GradientUIImage,
    tags: ['UI/UX', 'Motion', 'Network', '3D'],
    size: 'large',
  },
  // {
  //   name: 'RateX',
  //   image: RateXTokenImage,
  //   tags: ['IP', 'Brand', 'Social', 'Graphics'],
  //   size: 'small',
  // },
  // {
  //   name: 'RateX',
  //   image: RateXUIImage,
  //   tags: ['UI/UX', 'Crypto', 'Finance', 'Product Design'],
  //   size: 'small',
  // },
  {
    name: 'Paneco',
    image: PanecoBgImage,
    tags: ['3D', 'Video', 'Energy', 'Motion'],
    size: 'large',
  },
  {
    name: 'Mooncake',
    image: MooncakeMockupImage,
    tags: ['UI/UX', 'Crypto', 'Product Design', 'Finance'],
    size: 'small',
  },
  {
    name: 'Mooncake Brand',
    image: MooncakeImage,
    tags: ['Brand', 'Social', 'Crypto'],
    size: 'small',
  },
  // {
  //   name: 'Redacted-Airways',
  //   image: RedactedBgImage,
  //   tags: ['UI/UX', 'Motion', 'Crypto'],
  //   size: 'large',
  // },
  {
    name: 'Bitsota',
    image: BitsotaLogoImage,
    tags: ['Brand', 'Logo', 'Crypto'],
    size: 'small',
  },
  {
    name: 'Bitsota',
    image: BitsotaCardImage,
    tags: ['Brand', 'Social', 'Crypto'],
    size: 'small',
  },
  {
    name: 'Bitsota',
    image: BitsotaImage,
    tags: ['Brand', 'Social', 'Crypto'],
    size: 'large',
  },
  // {
  //   name: 'Jirasan',
  //   image: JirasanImage,
  //   tags: ['Social', 'UI/UX', 'Crypto'],
  //   size: 'large',
  // },
  // {
  //   name: 'Redacted',
  //   image: RedactedWebImage,
  //   tags: ['UI/UX', 'Web', 'NFT'],
  //   size: 'large',
  // },
  // {
  //   name: 'HiIoT',
  //   image: HilotHftImage,
  //   tags: ['UI/UX', 'Brand', 'Crypto','NFT'],
  //   size: 'small',
  // },
  // {
  //   name: 'ZO',
  //   image: ZOImage,
  //   tags: ['Brand', 'Crypto', 'Logo'],
  //   size: 'small',
  // },
  {
    name: 'Pixl',
    image: PixlImage,
    tags: ['Web', 'UI/UX', '3D', 'Animation'],
    size: 'large',
  },
  // {
  //   name: 'Swipooor',
  //   image: TradoorUIImage,
  //   tags: ['UI/UX', 'Finance', 'Web3'],
  //   size: 'large',
  // }
]

export interface FilterTagItemType {
  name: string;
}