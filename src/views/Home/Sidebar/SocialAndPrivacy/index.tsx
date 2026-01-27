import LinkedInSvg from '@/assets/images/social/linkedIn.svg'
import TwitterSvg from '@/assets/images/social/twitter.svg'
import DribbbleSvg from '@/assets/images/social/dribbble.svg'
import BehanceSvg from '@/assets/images/social/behance.svg'
import SocialItem from './SocialItem'
import TextItem from './TextItem'

const SocialAndPrivacy = () => {
  return (
    <div className="web-large:justify-center web-mini:px-[32px] flex items-center gap-[24px]">
      <SocialItem href='https://www.linkedin.com/company/nexaideas'>
        <LinkedInSvg />
      </SocialItem>
      <SocialItem href='https://x.com/Nexaideas'>
        <TwitterSvg />
      </SocialItem>
      <SocialItem href='https://dribbble.com/Nexaideas'>
        <DribbbleSvg />
      </SocialItem>
      <SocialItem href='https://www.behance.net/nexaideascs'>
        <BehanceSvg />
      </SocialItem>
      <TextItem>About Us</TextItem>
      <TextItem>Privacy</TextItem>
      <TextItem>FAQ</TextItem>
    </div>
  )
}

export default SocialAndPrivacy;