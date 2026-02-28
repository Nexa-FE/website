"use client";
import { ReactNode, useEffect, useRef, useState } from "react";
import Styles from "./index.module.scss";
import classNames from "classnames";
import CloseSvg from "@/assets/images/modal/close.svg";
import Scrollbar, { ScrollRef } from "../Scrollbar";
import useClickOutSide from "@/hooks/useClickOutSide";
import { createPortal } from "react-dom";

export interface ModalProps {
  visible: boolean;
  setVisible: (v: boolean) => void;
  width?: number;
}

export interface ModalFullProps extends ModalProps {
  children: ReactNode;
}

const Modal = (props: ModalFullProps) => {
  const { visible, setVisible, children, width } = props;
  const [isShow, setIsShow] = useState(visible);
  const scrollRef = useRef<ScrollRef>(null);
  const contentRef = useRef(null);
  const disabledRef = useRef(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (visible) {
      setIsShow(visible);
      disabledRef.current = false;
    } else {
      disabledRef.current = true;
    }
  }, [visible]);

  const onHide = () => {
    setIsShow(false);
    scrollRef.current?.scrollToTop();
    setTimeout(() => {
      setVisible(false);
    }, 500);
  };

  useClickOutSide(contentRef, () => {
    if (!disabledRef.current) {
      onHide();
    }
  });

  const modalContent = (
    <div
      className={classNames(
        Styles.modalContainer,
        "fixed inset-0 z-[101] flex-col-center",
        { [Styles.show]: visible && isShow, [Styles.hide]: visible && !isShow },
      )}
    >
      <div
        className={classNames(
          Styles.mask,
          "absolute inset-0 bg-black/80 backdrop-blur-[32px]",
        )}
      />
      <Scrollbar ref={scrollRef} className="h-screen w-full">
        <div
          className={classNames(
            Styles.modalMain,
            "w-full min-h-[100%] py-[100px] flex-col-center relative opacity-[0]",
          )}
        >
          <div
            ref={contentRef}
            className="relative p-[32px] rounded-[16px] bg-[#151515] duration-300"
            style={{ width: width || 560 }}
          >
            <div className="absolute right-[-16px] top-0 translate-x-[100%] w-[40px] h-[40px] flex-row-center bg-white/8 rounded-full hover:bg-white/16 duration-300 transition-colors cursor-pointer">
              <div
                className="w-[20px] h-[20px] cursor-pointer"
                onClick={onHide}
              >
                <CloseSvg />
              </div>
            </div>
            {children}
          </div>
        </div>
      </Scrollbar>
    </div>
  );
  const portalTarget = document.getElementById("portal-root") || document.body;

  return createPortal(modalContent, portalTarget);
};

export default Modal;
