import React, { useEffect, useRef, useState } from 'react';
import { LuChevronLeft, LuChevronRight, LuX } from 'react-icons/lu';

// Popup with the longer story of a project. Native <dialog> handles focus and the Escape key.
// Projects with a gallery get a viewer: browse with the arrows, click a screenshot for full size.
const ProjectDetails = ({ project, accent, startSlide = 0, onClose }) => {
  const ref = useRef(null);
  const [index, setIndex] = useState(startSlide);
  const [zoomed, setZoomed] = useState(false);
  const slides = project.gallery;
  const slide = slides?.[index];

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);

  const step = (by) => setIndex((index + by + slides.length) % slides.length);

  const handleKeyDown = (e) => {
    if (!slides) return;
    if (e.key === 'Escape' && zoomed) {
      // leave full size first, a second Escape closes the popup
      e.preventDefault();
      setZoomed(false);
    } else if (!zoomed && e.key === 'ArrowLeft') step(-1);
    else if (!zoomed && e.key === 'ArrowRight') step(1);
  };

  const arrow = 'slant w-11 h-9 flex items-center justify-center text-[#fff1dc] cursor-pointer before:bg-white/10 hover:before:bg-white/20';
  const size = zoomed
    ? 'w-fit max-w-[calc(100%-1rem)]'
    : `w-[calc(100%-2rem)] ${slides ? 'max-w-3xl' : 'max-w-xl'}`;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-label={project.title}
      className={`m-auto ${size} bg-gray-900 text-left border border-[#fff1dc]/25 backdrop:bg-black/80`}
    >
      {zoomed ? (
        <>
          <button
            type="button"
            autoFocus
            onClick={() => setZoomed(false)}
            aria-label="Back to the project"
            className="fixed top-3 right-3 z-10 p-2 bg-gray-900 text-white cursor-pointer"
          >
            <LuX size={24} />
          </button>
          <img src={slide.src} alt={slide.alt} onClick={() => setZoomed(false)} className="block max-w-none cursor-zoom-out" />
        </>
      ) : (
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <p className={`font-display font-medium text-base mb-2 ${accent}`}>{project.category}</p>
              <h3 className="font-display font-extrabold uppercase leading-none text-3xl text-[#fff1dc]">{project.title}</h3>
            </div>
            <button type="button" onClick={() => ref.current.close()} aria-label="Close" className="p-1 text-gray-400 hover:text-white cursor-pointer">
              <LuX size={24} />
            </button>
          </div>

          {slides && (
            <div className="mb-6">
              <button type="button" onClick={() => setZoomed(true)} aria-label={`View full size: ${slide.alt}`} className="block w-full aspect-[4/3] bg-black cursor-zoom-in">
                <img src={slide.src} alt={slide.alt} className="w-full h-full object-contain" />
              </button>
              <div className="flex items-center justify-center gap-4 mt-3 font-display font-medium text-base text-gray-400">
                <button type="button" onClick={() => step(-1)} aria-label="Previous screenshot" className={arrow}>
                  <LuChevronLeft size={20} />
                </button>
                <span aria-live="polite">{index + 1} / {slides.length}</span>
                <button type="button" onClick={() => step(1)} aria-label="Next screenshot" className={arrow}>
                  <LuChevronRight size={20} />
                </button>
              </div>
            </div>
          )}

          <p className="text-gray-300 leading-relaxed">{project.description}</p>
          <p className="mt-4 text-gray-300 leading-relaxed">{project.details}</p>
          <p className="mt-4 font-display font-medium text-base text-gray-400">{project.tech.join(' / ')}</p>
        </div>
      )}
    </dialog>
  );
};

export default ProjectDetails;
