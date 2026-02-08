import { useEffect, useState } from 'react';

interface Props {
  ref: React.RefObject<HTMLElement>;
  threshold: number;
  minThreshold?: number;
  listen?: boolean;
}

const useInViewport = (props: Props) => {
  const { ref, threshold, minThreshold, listen = true } = props
  const [inViewport, setInViewport] = useState(false);

  useEffect(() => {
    if (!ref.current || !listen) return; // 如果元素不存在或 inited 为 false，则不需要创建 observer

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInViewport(entry.isIntersecting);
      },
      {
        threshold
      }
    );

    observer.observe(ref.current); // 监听传入的 ref

    return () => {
      observer.disconnect();
    };
  }, [ref, threshold, minThreshold, listen]);

  return inViewport;
};

export default useInViewport;
