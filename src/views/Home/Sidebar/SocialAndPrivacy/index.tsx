import Button from '@/components/Button'
import { useCommonContext } from '@/context/useCommonContext'
import SocialAndPrivacyWeb from './Web'
import { useRef, useState } from 'react'
import useClickOutSide from '@/hooks/useClickOutSide'
import MenuSvg from '@/assets/images/header/menu.svg'
import SocialAndPrivacyMobile from './Mobile'

interface Props {
  placement?: 'right-bottom' | 'left-bottom';
}

export interface SocialAndPrivacyProps extends Props {
  isShowSocialAndPrivacyModal: boolean;
  setIsShowSocialAndPrivacyModal: (isShowSocialAndPrivacyModal: boolean) => void;
}

const SocialAndPrivacy = (props: Props) => {
  const { placement = 'left-bottom' } = props;
  const { isMobile } = useCommonContext();
  const [isShowSocialAndPrivacyModal, setIsShowSocialAndPrivacyModal] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  
  useClickOutSide(ref, () => {
    setIsShowSocialAndPrivacyModal(false);
  });
  
  const onShowSocialAndPrivacyModal = () => {
    setIsShowSocialAndPrivacyModal(!isShowSocialAndPrivacyModal);
  }

  return (
    <div
      ref={ref}
      className='relative'
    >
      {isMobile? (
        <div className='mobile:vw-size-32 opacity-80 active:opacity-100 duration-300' onClick={onShowSocialAndPrivacyModal}>
          <MenuSvg />
        </div>
      ) : (
        <Button type="secondary" onClick={onShowSocialAndPrivacyModal}>About</Button>
      )}
      {isShowSocialAndPrivacyModal && (
    <>
      {isMobile ? (
        <SocialAndPrivacyMobile
          isShowSocialAndPrivacyModal={isShowSocialAndPrivacyModal}
          setIsShowSocialAndPrivacyModal={setIsShowSocialAndPrivacyModal}
        />
      ) : (
        <SocialAndPrivacyWeb
          placement={placement}
          isShowSocialAndPrivacyModal={isShowSocialAndPrivacyModal}
          setIsShowSocialAndPrivacyModal={setIsShowSocialAndPrivacyModal}
        />
      )}
    </>
  )}
    </div>
  )
}

export default SocialAndPrivacy;