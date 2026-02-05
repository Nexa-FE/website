import React, { ReactNode, useState, useRef, useEffect, useMemo } from "react";
import styles from './index.module.scss';
import useClickOutSide from "@/hooks/useClickOutSide";
import classNames from "classnames";
import { createPortal } from 'react-dom';
import { useCommonContext } from "@/context/useCommonContext";

interface Props {
  children: ReactNode;
  content: ReactNode;
  visible: boolean;
  disabled?: boolean;
  outsideClose?: boolean;
  onVisibleChange: (visible: boolean) => void
  placement?: 'bottom-left' | 'bottom-right' | 'bottom-center' | 'top-left' | 'top-right' | 'top-center';
  offsetY?: number;
  animationFrom?: 'top' | 'bottom';
}

export default function Dropdown(props: Props) {
  const { children, content, visible, onVisibleChange, disabled, outsideClose = true, placement = 'bottom-left', offsetY = 12 } = props;

  const [isOpen, setIsOpen] = useState(visible);
  const [isHide, setIsHide] = useState(!visible);
  const [positionStyle, setPositionStyle] = useState({});
  const popoverRef = useRef(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<any>(null)
  const popoverHeightRef = useRef(0);
  const { bodyScale } = useCommonContext();

  useEffect(() => {
    if (visible) {
      onOpen()
    } else {
      setIsHide(true)
    }
  }, [visible])

  useClickOutSide(popoverRef, () => {
    if (outsideClose) {
      onVisibleChange(false)
    }
  })

  useEffect(() => {
    if (isHide) {
      timerRef.current = setTimeout(() => {
        setIsOpen(false)
        timerRef.current = null
      }, 280)
    }
  }, [isHide])

  const onOpen = () => {
    if (!isOpen && !disabled && !timerRef.current) {
      setIsOpen(true);
      setIsHide(false);
      onVisibleChange(true);

      requestAnimationFrame(() => {
        if (!popoverRef.current || !triggerRef.current) return;

        const el = popoverRef.current as HTMLElement;
        const triggerRect = triggerRef.current.getBoundingClientRect();
        const popoverHeight = el.offsetHeight;
        popoverHeightRef.current = popoverHeight;

        const newPositionStyle: React.CSSProperties & Record<string, any> = {};

        if (placement === 'bottom-left') {
          newPositionStyle.top = triggerRect.bottom  + offsetY;
          newPositionStyle.left = triggerRect.left;
        }

        setPositionStyle(newPositionStyle);
      });
    }
  };

  const computedPositionStyle = useMemo(() => {
    const { top, left } = positionStyle as { top: number; left: number };
    return {
      top: `${top / bodyScale}px`,
      left: `${left / bodyScale}px`,
    }
  }, [positionStyle, bodyScale])

  return (
    <>
      {React.cloneElement(children as React.ReactElement, {
        ref: (el: HTMLElement) => (triggerRef.current = el),
        className: classNames((children as React.ReactElement).props.className),
        onClick: onOpen
      })}
      {isOpen && createPortal(
        <div
          ref={popoverRef}
          className={classNames(
            'bg-[#151515]',
            styles.popover,
            {
              [styles.hide]: isHide,
              [styles.fromBottom]: props.animationFrom === 'bottom',
            },
          )}
          style={computedPositionStyle}
        >
          {content}
        </div>,
        document.body
      )}
    </>
  );
}