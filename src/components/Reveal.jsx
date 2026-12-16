import React, { useEffect, useRef, useState } from 'react';

// Plays an entrance animation the first time the element scrolls into view.
// The variants are defined in App.css.
const Reveal = ({ as: Tag = 'div', variant = 'rise', delay = 0, early = false, className = '', children }) => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        observer.disconnect();
      }
    }, { rootMargin: early ? '0px' : '0px 0px -28% 0px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [early]);

  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      className={`${seen ? 'is-seen' : ''} ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
