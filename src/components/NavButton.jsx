import React from 'react';
import { useTheme } from '../context/ThemeContext';

const NavButton = ({ section, activeSection, onSectionClick, isMobile = false }) => {
  const Icon = section.icon;
  const { theme } = useTheme();
  const activeColor = theme === 'synthwave' ? 'before:bg-pink-600 text-white' : 'before:bg-sky-300 text-[#06121f]';

  return (
    <button
      onClick={() => onSectionClick(section.id)}
      title={section.label}
      aria-label={section.label}
      className={`
        slant flex items-center gap-2 px-4 py-1.5 font-display font-semibold text-xl transition-colors
        ${activeSection === section.id
          ? `${activeColor}`
          : 'text-gray-300 hover:text-white hover:before:bg-white/10'}
        ${isMobile ? 'w-full justify-start' : ''}
      `}
    >
      <Icon size={18} />
      <span className={isMobile ? 'block' : 'hidden lg:block'}>{section.label}</span>
    </button>
  );
};

export default NavButton;
