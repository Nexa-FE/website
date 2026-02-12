import SocialItem from './SocialItem'
import TextItem from './TextItem'
import { useModalContext } from "@/context/useModalContext";
import classNames from 'classnames';
import { SocialAndPrivacyProps } from '.';
const SocialAndPrivacyWeb = (props: SocialAndPrivacyProps) => {
  const { placement, isShowSocialAndPrivacyModal, setIsShowSocialAndPrivacyModal } = props;
  const { setIsShowAboutUsModal, setIsShowPrivacyPolicyModal } = useModalContext();

  const onShowAboutUsModal = () => {
    setIsShowAboutUsModal(true);
    setIsShowSocialAndPrivacyModal(false);
  }
  const onShowPrivacyPolicyModal = () => {
    setIsShowPrivacyPolicyModal(true);
    setIsShowSocialAndPrivacyModal(false);
  }
  return (
    <div
      className={classNames(
        "bg-[#151515] border border-solid border-white/4 duration-300",
        'absolute bottom-[-12px] z-[10] rounded-[16px]',
        'py-[16px] px-[12px]',
        placement === 'right-bottom' ? 'right-0' : 'left-0',
        {
          'opacity-0 translate-y-[90%]': !isShowSocialAndPrivacyModal,
          'opacity-100 translate-y-full': isShowSocialAndPrivacyModal,
        }
      )}
    >
      <div className='flex-col gap-[8px]'>
        <TextItem onClick={onShowAboutUsModal}>About Us</TextItem>
        <TextItem onClick={onShowPrivacyPolicyModal}>Privacy</TextItem>
      </div>
      <div className='w-full h-[1px] bg-white/8 my-[8px]' />
      <div className='flex items-center h-[46px] px-[14px] gap-[32px]'>
        <SocialItem type='linkedIn' onClick={() => setIsShowSocialAndPrivacyModal(false)} />
        <SocialItem type='twitter' onClick={() => setIsShowSocialAndPrivacyModal(false)} />
        <SocialItem type='dribbble' onClick={() => setIsShowSocialAndPrivacyModal(false)} />
        <SocialItem type='behance' onClick={() => setIsShowSocialAndPrivacyModal(false)} />
      </div>
    </div>
  )
}

export default SocialAndPrivacyWeb;