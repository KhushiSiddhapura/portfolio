import { useEffect, useRef } from 'react';

export const StickyStackSection = ({
  children,
  wave,
  className = '',
  contentClassName = '',
}) => {
  const sectionRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const inner = innerRef.current;
    if (!section || !inner) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const updateStickyOffset = () => {
      const vh = window.innerHeight || 1;
      const height = section.offsetHeight || 0;
      const navClearance = window.innerWidth >= 640 ? 74 : 68;
      const stickyTop = Math.min(navClearance, vh - height);
      section.style.top = `${stickyTop}px`;
    };

    let rafId = null;

    const updateOverlap = () => {
      rafId = null;
      if (reducedMotion) return;

      const nextSection = section.nextElementSibling;
      if (!nextSection) return;

      const vh = window.innerHeight || 1;
      const nextRect = nextSection.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, 1 - nextRect.top / vh));

      if (progress <= 0) {
        inner.style.transform = '';
        inner.style.opacity = '';
      } else {
        const scale = 1 - progress * 0.055;
        const translateY = progress * -12;
        const opacity = Math.max(0.4, 1 - progress * 0.6);
        inner.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
        inner.style.opacity = `${opacity}`;
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateOverlap);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      updateStickyOffset();
      onScroll();
    });

    resizeObserver.observe(section);
    updateStickyOffset();
    updateOverlap();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateStickyOffset, { passive: true });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateStickyOffset);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section ref={sectionRef} className={`sticky ${className}`}>
      {wave}
      <div
        ref={innerRef}
        className={`origin-top will-change-[transform,opacity] ${contentClassName}`}
      >
        {children}
      </div>
    </section>
  );
};

export default StickyStackSection;
