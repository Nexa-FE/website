import { useRef } from 'react';
import SocialItem from './SocialItem'
import TextItem from './TextItem'
import { useModalContext } from "@/context/useModalContext";
import classNames from 'classnames';
const SocialAndPrivacyWeb = () => {
  const { setIsShowAboutUsModal, setIsShowSocialAndPrivacyModal, isShowSocialAndPrivacyModal } = useModalContext();

  const onShowAboutUsModal = () => {
    setIsShowAboutUsModal(true);
    setIsShowSocialAndPrivacyModal(false);
  }
  
  return (
    <div
      className={classNames(
        "bg-[#151515] border border-solid border-white/4 duration-300",
        'absolute left-0 bottom-[-12px] z-[99] rounded-[16px]',
        'w-[253px] py-[16px] px-[12px]',
        {
          'opacity-0 translate-y-[90%]': !isShowSocialAndPrivacyModal,
          'opacity-100 translate-y-full': isShowSocialAndPrivacyModal,
        }
      )}
    >
      <TextItem onClick={onShowAboutUsModal}>About Us</TextItem>
      <TextItem>Privacy</TextItem>
      <div className='flex'>
        <SocialItem type='linkedIn' />
        <SocialItem type='twitter' />
        <SocialItem type='dribbble' />
        <SocialItem type='behance' />
      </div>
    </div>
  )
}

export default SocialAndPrivacyWeb;