import React from 'react';
import Reveal from '../components/Reveal';
import { LuMail, LuGithub, LuLinkedin } from 'react-icons/lu';
import { contactInfo } from '../data/data';
import SectionHeading from '../components/SectionHeading';
import { useTheme } from '../context/ThemeContext';

const iconComponents = {
  Mail: LuMail,
  Github: LuGithub,
  Linkedin: LuLinkedin
};

const Contact = () => {
  const { theme } = useTheme();
  const accent = theme === 'synthwave' ? 'text-pink-400' : 'text-sky-300';

  return (
    <section id="contact" className="min-h-screen flex items-center py-24 bg-gray-800/50">
      <div className="w-full max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading>Let's Connect</SectionHeading>

        <p className="text-xl text-gray-300 mb-10 max-w-2xl">
          I'm always interested in new opportunities and exciting projects.
          Let's discuss how we can work together!
        </p>

        <ul>
          {contactInfo.map((contact, index) => {
            const Icon = iconComponents[contact.icon];
            return (
              <Reveal as="li" variant="left" delay={index * 120} key={contact.label} className="border-t border-[#fff1dc]/15">
                <a href={contact.href} className="group grid sm:grid-cols-12 gap-1 sm:gap-8 items-center py-5 motion-safe:transition-[padding] hover:pl-3">
                  <span className={`sm:col-span-3 flex items-center gap-3 font-display font-semibold text-2xl ${accent}`}>
                    <Icon size={22} />
                    {contact.label}
                  </span>
                  <span className="sm:col-span-9 break-all font-display font-medium text-2xl text-[#fff1dc] group-hover:underline underline-offset-8 decoration-2">
                    {contact.value}
                  </span>
                </a>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
