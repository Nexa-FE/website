import Button from '@/components/Button'
import { useCommonContext } from '@/context/useCommonContext'
import SocialAndPrivacyWeb from './Web'
import { useModalContext } from '@/context/useModalContext'
import { useRef } from 'react'
import useClickOutSide from '@/hooks/useClickOutSide'

const SocialAndPrivacy = () => {
  const { isMobile } = useCommonContext();
  const { isShowSocialAndPrivacyModal, setIsShowSocialAndPrivacyModal } = useModalContext();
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
      <Button type="secondary" onClick={onShowSocialAndPrivacyModal}>About</Button>
      {isMobile ? (
        <div>123</div>
      ) : (
        <SocialAndPrivacyWeb />
      )}
    </div>
  )
}

export default SocialAndPrivacy;