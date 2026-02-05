import { ReactNode, useEffect, useRef, useState } from "react";
import Styles from './index.module.scss'
import classNames from "classnames";
import { ModalProps } from "../Modal";
import Scrollbar, { ScrollRef } from "../Scrollbar";

export interface PopupProps extends ModalProps {
  full?: boolean;
  zIndex?: number;
  rightChildren?: ReactNode;
}

export interface PopupFullProps extends PopupProps {
  title: string | ReactNode;
  children: ReactNode,
  fitContent?: boolean,
}

const Popup = (props: PopupFullProps) => {
  const { visible, setVisible, children, title, fitContent, disabledClose, disabledMaskClose, full, rightChildren, zIndex = 999 } = props
  const [isShow, setIsShow] = useState(visible)
  const scrollRef = useRef<ScrollRef>(null)

  useEffect(() => {
    if (visible) {
      setIsShow(visible)
    }
  }, [visible])

  const onHide = () => {
    if (disabledMaskClose) {
      return
    }
    setIsShow(false)
    scrollRef.current?.scrollToTop()
    setTimeout(() => {
      setVisible(false)
    }, 500)
  }

  return (
    <div
      className={classNames(
        Styles.modalContainer,
        'fixed inset-[0] flex justify-end',
        {
          [Styles.show]: visible && isShow,
          [Styles.hide]: visible && !isShow
        }
      )}
      style={{ zIndex }}
    >
      {!full && (
        <div className={classNames(Styles.mask, 'absolute inset-[0] bg-black/80 backdrop-blur-[8px]')} onClick={onHide} />
      )}
      <div
        className={classNames(
          Styles.modalMain,
          {
            'h-[80%]': !fitContent && !full,
            'h-full bg-black': full,
            'bg-[#1C1C1C]': !full,
            [Styles.full]: full
          },
          'w-full bottom-[0] absolute opacity-[0] flex-col'
        )}
      >
        <div className={classNames("flex justify-between items-center vw-px-20", full? 'vw-h-60' : 'vw-pt-20 vw-pb-24')}>
          {/* {full && (
            <div className="vw-w-108">
              <span className="vw-size-32 border-solid vw-border-1 border-white/4 bg-white/8 rounded-full flex-row-center" onClick={onHide}>
                <span className="vw-size-16">
                  <LeftSvg />
                </span>
              </span>
            </div>
          )} */}
          <span className='vw-text-16 text-white vw-leading-20 font-bold'>{title}</span>
          {full && (
            <div className="vw-w-108">
              {rightChildren}
            </div>
          )}
        </div>
        {fitContent? children : (
          <div className='flex-[1] overflow-hidden'>
            <Scrollbar ref={scrollRef}>
              { children }
            </Scrollbar>
          </div>
        )}
      </div>
    </div>
  )
}

export default Popup