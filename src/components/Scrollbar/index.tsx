import { ReactNode, UIEventHandler, useRef, useImperativeHandle, forwardRef } from "react";
import styles from './index.module.scss'
import classNames from "classnames";

interface Props {
  children: ReactNode;
  className?: string;
  onScroll?: UIEventHandler;
}

export interface ScrollRef {
  scrollToTop: () => void
}

/**
 * common scroll components
 * @description common config
 */
const Scrollbar = forwardRef((props: Props, ref) => {
  const { children, onScroll, className } = props;
  const scrollbarRef = useRef<HTMLDivElement>(null);

  // provide scrollToTop to out components
  useImperativeHandle(ref, () => ({
    scrollToTop: () => {
      if (scrollbarRef.current) {
        scrollbarRef.current.scrollTop = 0;
      }
    },
  }));

  return (
    <div
      ref={scrollbarRef}
      className={classNames(styles.scrollbars, className)}
      onScroll={onScroll}
    >
      {children}
    </div>
  );
});

Scrollbar.displayName = 'Scrollbar';

export default Scrollbar;
