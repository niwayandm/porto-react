import React from 'react';
import Reveal from './Reveal';

const SectionHeading = ({ children }) => (
  <Reveal as="h2" variant="slide" className="font-display font-extrabold uppercase leading-none text-[#fff1dc] text-6xl md:text-8xl pb-5 mb-10 border-b-2 border-[#fff1dc]/25">
    {children}
  </Reveal>
);

export default SectionHeading;
