import React, { useState } from 'react';
import Reveal from '../components/Reveal';
import { skillsCategories } from '../data/data';
import SectionHeading from '../components/SectionHeading';
import { useTheme } from '../context/ThemeContext';

const categoryLabels = {
  languages: 'Programming Languages',
  tools: 'Tools & Frameworks',
  machineLearning: 'Machine Learning & AI'
};

const SkillList = ({ skills }) => (
  <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8">
    {skills.map(({ skill, devicon, customIcon, icon: Icon, color }, index) => (
      <Reveal early as="li" variant="pop" delay={index * 50} key={skill} className="group flex items-center gap-4 py-4 border-t border-[#fff1dc]/15">
        <span className="w-10 h-10 shrink-0 flex items-center justify-center motion-safe:transition-transform motion-safe:group-hover:scale-125 motion-safe:group-hover:-rotate-6">
          {devicon && <i className={`${devicon} text-4xl`} aria-hidden="true" />}
          {Icon && <Icon size={36} color={color} aria-hidden="true" />}
          {customIcon && <img src={customIcon} alt="" className="w-10 h-10 object-contain" />}
        </span>
        <span className="font-display font-semibold text-xl leading-tight text-[#fff1dc]">{skill}</span>
      </Reveal>
    ))}
  </ul>
);

const Skills = () => {
  const { theme } = useTheme();
  const categories = Object.keys(skillsCategories);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const activeColor = theme === 'synthwave' ? 'before:bg-pink-600 text-white' : 'before:bg-sky-300 text-[#06121f]';
  const accent = theme === 'synthwave' ? 'text-pink-400' : 'text-sky-300';

  return (
    <section id="skills" className="min-h-screen py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading>Skills</SectionHeading>

        <div className="flex flex-wrap gap-2 mb-10 font-display font-medium text-xl">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`slant px-4 py-1 transition-colors
                ${activeCategory === category
                  ? `${activeColor} font-semibold`
                  : 'text-gray-400 hover:text-[#fff1dc] hover:before:bg-white/10'}
              `}
            >
              {categoryLabels[category] || category}
            </button>
          ))}
        </div>

        {activeCategory === 'machineLearning' ? (
          <>
            <SkillList skills={skillsCategories.machineLearning.tools} />

            <h3 className={`font-display font-semibold text-xl mt-10 mb-3 ${accent}`}>Techniques</h3>
            <ul>
              {skillsCategories.machineLearning.techniques.map(({ skill }, index) => (
                <Reveal early as="li" variant="left" delay={index * 80} key={skill} className="py-3 border-t border-[#fff1dc]/15 text-gray-300">{skill}</Reveal>
              ))}
            </ul>
          </>
        ) : (
          <SkillList skills={skillsCategories[activeCategory]} />
        )}
      </div>
    </section>
  );
};

export default Skills;
