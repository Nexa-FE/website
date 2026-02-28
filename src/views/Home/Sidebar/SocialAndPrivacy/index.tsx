import Button from '@/components/Button'
import { useCommonContext } from '@/context/useCommonContext'
import SocialAndPrivacyWeb from './Web'
import { useRef, useState } from 'react'
import useClickOutSide from '@/hooks/useClickOutSide'
import MenuSvg from '@/assets/images/header/menu.svg'
import SocialAndPrivacyMobile from './Mobile'
import classNames from 'classnames'
import CloseSvg from '@/assets/images/header/close.svg';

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
      <div 
        className="relative z-[100] mobile:vw-size-32 opacity-80 active:opacity-100 cursor-pointer"
        onClick={onShowSocialAndPrivacyModal}
      >
        <div className={classNames(
          'w-full h-full transition-transform duration-500 ease-in-out',
          { 'rotate-180': isShowSocialAndPrivacyModal }
        )}>
          <div className={classNames(
            'absolute inset-0 transition-opacity duration-300 flex items-center justify-center',
            { 'opacity-0': isShowSocialAndPrivacyModal, 'opacity-100': !isShowSocialAndPrivacyModal }
          )}>
            <MenuSvg />
          </div>
          <div className={classNames(
            'absolute inset-0 transition-opacity duration-300 flex items-center justify-center',
            { 'opacity-100': isShowSocialAndPrivacyModal, 'opacity-0': !isShowSocialAndPrivacyModal }
          )}>
            <CloseSvg />
          </div>
        </div>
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