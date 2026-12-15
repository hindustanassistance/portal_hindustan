import React, { useEffect, useRef } from 'react';
import lottie from 'lottie-web';

export default function Lottie({ animationData, loop = true, autoplay = true, className = '', style }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    let anim = null;
    let cancelled = false;

    const initAnim = (data) => {
      if (cancelled || !containerRef.current || !data) return;
      anim = lottie.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop,
        autoplay,
        animationData: data,
      });
    };

    if (animationData && typeof animationData === 'object') {
      initAnim(animationData);
    } else {
      fetch('/lottie/animation.json')
        .then((r) => r.json())
        .then((data) => initAnim(data))
        .catch(() => {});
    }

    return () => {
      cancelled = true;
      anim?.destroy();
    };
  }, [animationData, loop, autoplay]);

  return <div ref={containerRef} className={className} style={style} />;
}
