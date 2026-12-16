import React from 'react';
import Reveal from '../components/Reveal';
import { experience, education } from '../data/data';
import SectionHeading from '../components/SectionHeading';
import { useTheme } from '../context/ThemeContext';

// One ruled row: dates on the left, details on the right
const Entry = ({ duration, title, place, description, accent }) => (
  <Reveal variant="left" className="grid md:grid-cols-12 gap-2 md:gap-8 py-8 border-t border-[#fff1dc]/15">
    <p className="md:col-span-3 font-display font-medium text-base text-gray-400 md:pt-2">{duration}</p>
    <div className="md:col-span-9 max-w-3xl">
      <h4 className="font-display font-extrabold uppercase leading-none text-3xl md:text-4xl text-[#fff1dc]">{title}</h4>
      <p className={`mt-2 mb-3 font-display text-base font-semibold ${accent}`}>{place}</p>
      <p className="text-gray-300 leading-relaxed">{description}</p>
    </div>
  </Reveal>
);

const Resume = () => {
  const { theme } = useTheme();
  const accent = theme === 'synthwave' ? 'text-pink-400' : 'text-sky-300';

  return (
    <section id="resume" className="min-h-screen py-24 bg-gray-800/50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading>Resume</SectionHeading>

        <h3 className={`font-display font-semibold mb-4 ${accent}`}>Experience</h3>
        <ol>
          {experience.map((job) => (
            <Entry
              key={job.title}
              duration={job.duration}
              title={job.title}
              place={job.company}
              description={job.description}
              accent={accent}
            />
          ))}
        </ol>

        <h3 className={`font-display font-semibold mt-12 mb-4 ${accent}`}>Education</h3>
        <ol>
          {education.map((edu) => (
            <Entry
              key={edu.institution}
              duration={edu.duration}
              title={edu.degree}
              place={edu.institution}
              description={edu.notes}
              accent={accent}
            />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Resume;
