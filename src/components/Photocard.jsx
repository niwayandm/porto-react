import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

// A collectible-style photocard. Hover or tap to animate it; each theme moves its own way (see App.css)
const Photocard = ({ src, name }) => {
  const { theme } = useTheme();
  const [lifted, setLifted] = useState(false);
  const back = theme === 'synthwave' ? 'bg-pink-600' : 'bg-sky-400';

  const handleMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', (e.clientX - box.left) / box.width);
    e.currentTarget.style.setProperty('--y', (e.clientY - box.top) / box.height);
  };

  const handleLeave = (e) => {
    e.currentTarget.style.removeProperty('--x');
    e.currentTarget.style.removeProperty('--y');
  };

  return (
    <button
      type="button"
      onClick={() => setLifted(!lifted)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      aria-pressed={lifted}
      aria-label={`Photocard of ${name}`}
      data-theme={theme}
      className="photocard relative block w-full max-w-xs mx-auto md:mx-0"
    >
      <span aria-hidden="true" className={`photocard-back absolute inset-0 rounded-2xl ${back}`} />
      <span className="photocard-front relative block rounded-2xl bg-[#fff1dc] p-3">
        <img
          src={src}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://placehold.co/600x840?text=Image+Not+Available";
          }}
          alt={name}
          className="block w-full aspect-[4/5] rounded-lg object-cover"
        />
        <span className="block pt-3 pb-1 text-center font-display font-extrabold uppercase leading-none text-2xl text-[#240b3f]">
          {name}
        </span>
      </span>
      <span aria-hidden="true" className="photocard-accent photocard-accent-top" />
      <span aria-hidden="true" className="photocard-accent photocard-accent-bottom" />
    </button>
  );
};

export default Photocard;
