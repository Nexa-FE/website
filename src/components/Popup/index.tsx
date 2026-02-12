import { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import Styles from './index.module.scss'
import classNames from "classnames";
import { ModalProps } from "../Modal";
import Scrollbar, { ScrollRef } from "../Scrollbar";

/** 下拉超过该高度（px）松手后关闭 */
const DRAG_CLOSE_THRESHOLD = 60;

export interface PopupProps extends ModalProps {
  zIndex?: number;
}

export interface PopupFullProps extends PopupProps {
  children: ReactNode,
  fitContent?: boolean,
}

const Popup = (props: PopupFullProps) => {
  const { visible, setVisible, children, fitContent, zIndex = 999 } = props
  const [isShow, setIsShow] = useState(visible)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const scrollRef = useRef<ScrollRef>(null)
  const dragStartY = useRef(0)

  useEffect(() => {
    if (visible) {
      setIsShow(visible)
    }
  }, [visible])

  const onHide = useCallback(() => {
    setIsShow(false)
    scrollRef.current?.scrollToTop()
    setTimeout(() => {
      setVisible(false)
      setDragOffset(0)
    }, 500)
  }, [setVisible])

  const onDragStart = useCallback((e: React.TouchEvent) => {
    dragStartY.current = e.touches[0].clientY
    setIsDragging(true)
  }, [])

  const onDragMove = useCallback((e: React.TouchEvent) => {
    const y = e.touches[0].clientY
    const delta = y - dragStartY.current
    setDragOffset((prev) => Math.max(0, prev + delta))
    dragStartY.current = y
  }, [])

  const onDragEnd = useCallback(() => {
    setIsDragging(false)
    if (dragOffset >= DRAG_CLOSE_THRESHOLD) {
      onHide()
    } else {
      setDragOffset(0)
    }
  }, [dragOffset, onHide])

  return (
    <div
      className={classNames(
        Styles.modalContainer,
        "fixed inset-[0] flex justify-end",
        {
          [Styles.show]: visible && isShow,
          [Styles.hide]: visible && !isShow,
        },
      )}
      style={{ zIndex }}
    >
      <div
        className={classNames(
          Styles.mask,
          "absolute inset-[0] bg-black/80 backdrop-blur-[8px]",
        )}
        onClick={onHide}
      />
      <div
        className={classNames(
          Styles.modalMain,
          {
            "h-[80%]": !fitContent,
          },
          "w-full bottom-[0] absolute opacity-[0] flex-col",
        )}
      >
        <div
          className="flex flex-col flex-1 min-h-0 w-full bg-[#1C1C1C]"
          style={{
            ...(dragOffset > 0 && { transform: `translateY(${dragOffset}px)` }),
            ...(isDragging && { transition: "none" }),
          }}
        >
          <div
            className="flex-row-center mobile:vw-py-12 touch-none"
            onTouchStart={onDragStart}
            onTouchMove={onDragMove}
            onTouchEnd={onDragEnd}
          >
            <div className="mobile:vw-h-4 mobile:vw-w-60 mobile:vw-rounded-6 bg-white/20" />
          </div>
          {fitContent ? (
            children
          ) : (
            <div className="flex-[1] overflow-hidden ">
              <Scrollbar ref={scrollRef} >
                {children}
              </Scrollbar>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Popup