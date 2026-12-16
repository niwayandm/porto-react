import { LuMenu, LuX, LuZap, LuDroplets } from 'react-icons/lu';
import NavButton from '../components/NavButton';
import { sections } from '../data/data';
import { useTheme } from '../context/ThemeContext';
import { themes } from '../context/ThemeContext';
import Logo from '../assets/Logo';

const themeOrder = ['synthwave', 'ocean'];

const themeIcons = {
  synthwave: LuZap,
  ocean: LuDroplets
};

const activeThemeClasses = {
  synthwave: 'before:bg-pink-600 before:border-pink-400 text-white',
  ocean: 'before:bg-sky-300 before:border-sky-200 text-[#06121f]'
};

const inactiveThemeClasses = 'text-gray-400 before:border-gray-700 hover:before:bg-gray-800 transition-colors';

const Header = ({ activeSection, isMenuOpen, setIsMenuOpen, scrollToSection }) => {
  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { theme, setTheme } = useTheme();

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 text-white backdrop-blur-sm transition-colors duration-300 ${theme === 'ocean' ? 'bg-[#06121f]/95' : 'bg-gray-900/95'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo only */}
          <div className="group w-10 h-10 cursor-pointer relative" onClick={handleLogoClick}>
            <div className="absolute inset-0 transition-transform duration-300 transform group-hover:scale-110">
              <Logo />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {sections.map((section) => (
              <NavButton
                key={section.id}
                section={section}
                activeSection={activeSection}
                onSectionClick={scrollToSection}
              />
            ))}
            <div className="flex items-center space-x-2">
              {themeOrder.map((id) => {
                const isActive = theme === id;
                const Icon = themeIcons[id];

                return (
                  <button
                    key={id}
                    onClick={() => setTheme(id)}
                    className={`slant p-2 before:border ${isActive ? activeThemeClasses[id] : inactiveThemeClasses}`}
                    title={themes[id].label}
                    aria-pressed={isActive}
                  >
                    <Icon size={18} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-700 text-white transition-colors"
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <LuX size={24} /> : <LuMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={
        `md:hidden ${theme === 'ocean' ? 'bg-[#0b2138]' : 'bg-gray-800'} border-t border-gray-700 text-white transition-all duration-300 overflow-hidden
        ${isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}
      `}>
        <div className="px-4 py-2 space-y-1">
          {sections.map((section) => (
            <NavButton
              key={section.id}
              section={section}
              activeSection={activeSection}
              onSectionClick={scrollToSection}
              isMobile
            />
          ))}
          <div className="pt-2 grid grid-cols-2 gap-2">
            {themeOrder.map((id) => {
              const isActive = theme === id;
              const Icon = themeIcons[id];
              const label = themes[id].label;

              return (
                <button
                  key={id}
                  onClick={() => setTheme(id)}
                  className={`slant p-2 before:border w-full flex items-center justify-center ${isActive ? activeThemeClasses[id] : inactiveThemeClasses}`}
                  title={label}
                >
                  <Icon size={18} className="mr-2" />
                  <span className="font-display font-semibold text-xl">{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;