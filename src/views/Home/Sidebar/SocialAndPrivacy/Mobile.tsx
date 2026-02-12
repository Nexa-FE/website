import SocialItem from './SocialItem'
import TextItem from './TextItem'
import { useModalContext } from "@/context/useModalContext";
import classNames from 'classnames';
import { SocialAndPrivacyProps } from '.';
import Logo from '@/components/Logo';
import CloseSvg from '@/assets/images/header/close.svg';
import { useEffect, useState } from 'react';

const SocialAndPrivacyMobile = (props: SocialAndPrivacyProps) => {
  const {isShowSocialAndPrivacyModal, setIsShowSocialAndPrivacyModal } = props;
  const { setIsShowAboutUsModal } = useModalContext();
  const { setIsShowPrivacyPolicyModal } = useModalContext();
  const [hide, setHide] = useState(false);

  useEffect(() => {
    if (isShowSocialAndPrivacyModal) {
      setHide(false);
    }
  }, [isShowSocialAndPrivacyModal])

  useEffect(() => {
    if (hide) {
      setTimeout(() => {
        setIsShowSocialAndPrivacyModal(false);
      }, 300)
    }
  }, [hide])

  const onShowAboutUsModal = () => {
    setIsShowAboutUsModal(true);
    setTimeout(() => {
      setHide(true);
    }, 300)
  }
  const onShowPrivacyPolicyModal = () => {
    setIsShowPrivacyPolicyModal(true);
    setTimeout(() => {
      setHide(true);
    }, 300)
  }
  return (
    <div className={classNames(
      'fixed inset-0 z-[99] duration-300 overflow-hidden',
      {
        'opacity-0 h-[0px]': !isShowSocialAndPrivacyModal,
        'opacity-0': hide,
        'opacity-100': isShowSocialAndPrivacyModal && !hide,
      }
    )}>
      <div className='absolute inset-0 bg-black/80 backdrop-blur-[128px] z-0' />
      <div className='bg-black relative z-[2]'>
        <div className='mobile:vw-h-60 flex-row-center-between mobile:vw-px-24'>
          <Logo />
          <div className='mobile:vw-size-32 opacity-80 active:opacity-100 duration-300' onClick={() => setHide(true)}>
            <CloseSvg />
          </div>
        </div>
        <div className={classNames(
          'mobile:vw-pt-40 mobile:vw-pb-72 mobile:vw-px-20',
          'relative duration-500',
          {
            '-translate-y-[20%]': !isShowSocialAndPrivacyModal || hide,
            'translate-y-0': isShowSocialAndPrivacyModal && !hide,
          }
        )}>
          <div className='flex-col mobile:vw-gap-8'>
            <TextItem onClick={onShowAboutUsModal}>About Us</TextItem>
            <TextItem onClick={onShowPrivacyPolicyModal}>Privacy</TextItem>
          </div>
          <div className='w-full mobile:vw-h-1 bg-white/8 mobile:vw-my-8' />
          <div className='flex-row-center mobile:vw-py-16 mobile:vw-gap-32'>
            <SocialItem type='linkedIn' onClick={() => setHide(true)} />
            <SocialItem type='twitter' onClick={() => setHide(true)} />
            <SocialItem type='dribbble' onClick={() => setHide(true)} />
            <SocialItem type='behance' onClick={() => setHide(true)} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default SocialAndPrivacyMobile;