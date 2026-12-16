import React, { useCallback, useRef, useState } from 'react';
import ProjectDetails from './ProjectDetails';
import Slideshow from './Slideshow';
import Reveal from './Reveal';
import { useTheme } from '../context/ThemeContext';

const ProjectCard = ({ project, featured = false, flipped = false }) => {
  const { theme } = useTheme();
  const accent = theme === 'synthwave' ? 'text-pink-400' : 'text-sky-300';

  const activeColor = theme === 'synthwave' ? 'before:bg-pink-600' : 'before:bg-sky-300';
  const currentSlide = useRef(0);
  const [startSlide, setStartSlide] = useState(0);
  const trackSlide = useCallback((index) => { currentSlide.current = index; }, []);
  const [showDetails, setShowDetails] = useState(false);
  const action = 'font-display font-semibold text-xl text-[#fff1dc] underline underline-offset-8 decoration-2 hover:no-underline';

  return (
    <article className={featured ? 'grid md:grid-cols-12 gap-6 md:gap-10 items-center' : ''}>
      <div className={featured ? `md:col-span-7 ${flipped ? 'md:order-last' : ''}` : ''}>
        {featured && project.gallery ? (
          <Slideshow slides={project.gallery} activeColor={activeColor} hold={showDetails} onSlideChange={trackSlide} />
        ) : (
          <div className={`group aspect-video overflow-hidden bg-gray-900 ${featured ? '' : 'mb-4'}`}>
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://placehold.co/600x400?text=Image+Not+Available";
              }}
              className="w-full h-full object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
            />
          </div>
        )}
      </div>

      <div className={featured ? 'md:col-span-5' : ''}>
        <p className={`font-display font-medium text-base mb-2 ${accent}`}>{project.category}</p>
        <h3 className={`font-display font-extrabold uppercase leading-none text-[#fff1dc] mb-3 ${featured ? 'text-4xl md:text-5xl' : 'text-3xl'}`}>
          {project.title}
        </h3>
        <p className={`text-gray-300 leading-relaxed ${featured ? '' : 'text-sm'}`}>{project.description}</p>
        <p className="mt-3 font-display font-medium text-base text-gray-400">{project.tech.join(' / ')}</p>

        {(project.details || project.link || project.repo) && (
          <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
            {project.details && (
              <button type="button" onClick={() => { setStartSlide(featured ? currentSlide.current : 0); setShowDetails(true); }} aria-haspopup="dialog" className={`${action} cursor-pointer`}>
                Read more
              </button>
            )}
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer" className={action}>Visit site</a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noreferrer" className={action}>View code</a>
            )}
          </div>
        )}
      </div>

      {showDetails && (
        <ProjectDetails
          project={project}
          accent={accent}
          startSlide={startSlide}
          onClose={() => setShowDetails(false)} />
      )}
    </article>
  );
};

export default ProjectCard;
