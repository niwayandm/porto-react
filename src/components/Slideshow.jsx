import React, { useEffect, useRef, useState } from 'react';

const INTERVAL = 4000;

// Cross-fading screenshots. Advances only while on screen, pauses on hover or keyboard focus,
// and stops for good once the visitor picks a slide.
const Slideshow = ({ slides, activeColor, hold = false, onSlideChange }) => {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [picked, setPicked] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.5 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    onSlideChange?.(index);
  }, [index, onSlideChange]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!inView || hold || paused || picked || reducedMotion) return;
    const timer = setTimeout(() => setIndex((index + 1) % slides.length), INTERVAL);
    return () => clearTimeout(timer);
  }, [index, inView, hold, paused, picked, slides.length]);

  return (
    <div
      ref={ref}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[4/3] bg-black">
        {slides.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            aria-hidden={i !== index}
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-contain motion-safe:transition-opacity motion-safe:duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
      </div>

      <div className="flex justify-center gap-1 mt-2">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => { setIndex(i); setPicked(true); }}
            aria-label={`Screenshot ${i + 1} of ${slides.length}`}
            aria-current={i === index}
            className="group px-1 py-2 cursor-pointer"
          >
            <span className={`slant block w-7 h-2 ${i === index ? activeColor : 'before:bg-[#fff1dc]/25 group-hover:before:bg-[#fff1dc]/50'}`} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default Slideshow;
