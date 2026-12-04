import { useEffect, useRef } from 'react';

export const StackRecede = ({ children, className = '' }) => {
  const sectionRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = null;

    const update = () => {
      rafId = null;
      const section = sectionRef.current;
      const inner = innerRef.current;
      if (!section || !inner) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      // Recede only when the section is scrolling out and the next section is rising over it
      let progress = 0;
      if (rect.top < 0 && rect.bottom > 0 && rect.bottom < vh) {
        progress = Math.min(1, Math.max(0, 1 - rect.bottom / vh));
      } else if (rect.bottom <= 0) {
        progress = 1;
      }

      if (progress === 0) {
        inner.style.transform = '';
        inner.style.opacity = '';
      } else {
        const scale = 1 - progress * 0.035;
        const translateY = progress * 16;
        const opacity = 1 - progress * 0.35;
        inner.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
        inner.style.opacity = `${opacity}`;
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={sectionRef} className={className}>
      <div ref={innerRef} className="origin-top will-change-[transform,opacity]">
        {children}
      </div>
    </div>
  );
};

export default StackRecede;
