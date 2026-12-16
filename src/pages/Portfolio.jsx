import React, { useRef, useState } from 'react';
import Reveal from '../components/Reveal';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import ProjectCard from '../components/ProjectCard';
import SectionHeading from '../components/SectionHeading';
import { projects } from '../data/data';
import { useTheme } from '../context/ThemeContext';

const ALL = 'All';
const PAGE_SIZE = 6;
const categories = [ALL, ...new Set(projects.map((project) => project.category))];
const featuredProjects = projects.filter((project) => project.featured);
const otherProjects = projects.filter((project) => !project.featured);

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [page, setPage] = useState(1);
  const gridRef = useRef(null);
  const { theme } = useTheme();
  const activeColor = theme === 'synthwave' ? 'before:bg-pink-600 text-white' : 'before:bg-sky-300 text-[#06121f]';

  const showingAll = activeCategory === ALL;
  const matches = showingAll
    ? otherProjects
    : projects.filter((project) => project.category === activeCategory);
  const pageCount = Math.ceil(matches.length / PAGE_SIZE);
  const displayed = matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const selectCategory = (category) => {
    setActiveCategory(category);
    setPage(1);
  };

  const goToPage = (next) => {
    setPage(next);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gridRef.current.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const pageButton = 'slant min-w-11 h-11 px-3 flex items-center justify-center transition-colors disabled:opacity-30';
  const idleButton = 'text-gray-400 enabled:hover:text-[#fff1dc] enabled:hover:before:bg-white/10';

  const accent = theme === 'synthwave' ? 'text-pink-400' : 'text-sky-300';
  const groupLabel = `font-display font-semibold text-2xl pb-3 border-b border-[#fff1dc]/15 ${accent}`;

  return (
    <section id="portfolio" className="min-h-screen py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading>Projects</SectionHeading>

        <div className="flex flex-wrap gap-2 mb-12 font-display font-medium text-xl">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => selectCategory(category)}
              aria-pressed={activeCategory === category}
              className={`slant px-4 py-1 transition-colors
                ${activeCategory === category
                  ? `${activeColor} font-semibold`
                  : 'text-gray-400 hover:text-[#fff1dc] hover:before:bg-white/10'}
              `}
            >
              {category}
            </button>
          ))}
        </div>

        {showingAll && (
          <div className="mb-20">
            <h3 className={`${groupLabel} mb-10`}>Featured</h3>
            <div className="space-y-12 md:space-y-4">
              {featuredProjects.map((project, index) => (
                <Reveal key={project.title} variant={index % 2 === 1 ? 'right' : 'left'}>
                  <ProjectCard project={project} featured flipped={index % 2 === 1} />
                </Reveal>
              ))}
            </div>
          </div>
        )}

        <div ref={gridRef} className="scroll-mt-24">
          {showingAll && <h3 className={`${groupLabel} mb-10`}>More projects</h3>}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {displayed.map((project, index) => (
              <Reveal key={project.title} delay={(index % 3) * 100}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>

        {pageCount > 1 && (
          <nav aria-label="Project pages" className="mt-14 flex flex-wrap gap-2 font-display font-semibold text-xl">
            <button
              onClick={() => goToPage(page - 1)}
              disabled={page === 1}
              aria-label="Previous page"
              className={`${pageButton} ${idleButton}`}
            >
              <LuChevronLeft size={20} />
            </button>

            {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
              <button
                key={number}
                onClick={() => goToPage(number)}
                aria-label={`Page ${number}`}
                aria-current={page === number ? 'page' : undefined}
                className={`${pageButton} ${page === number ? `${activeColor}` : idleButton}`}
              >
                {number}
              </button>
            ))}

            <button
              onClick={() => goToPage(page + 1)}
              disabled={page === pageCount}
              aria-label="Next page"
              className={`${pageButton} ${idleButton}`}
            >
              <LuChevronRight size={20} />
            </button>
          </nav>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
