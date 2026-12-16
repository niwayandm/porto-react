import React from 'react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import Photocard from '../components/Photocard';

const profileImg = '/img/profile-img.png';

const About = () => {
  const experienceYears = new Date().getFullYear() - 2022;

  return (
    <section id="about" className="min-h-screen flex items-center py-24">
      <div className="w-full max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeading>About Me</SectionHeading>

        <div className="grid md:grid-cols-12 gap-10 items-start">
          <Reveal variant="drop" className="md:col-span-5">
            <Photocard src={profileImg} name="Ni Wayan Devina Maharani" />
          </Reveal>

          <Reveal variant="right" delay={150} className="md:col-span-7 space-y-6 text-lg text-gray-300 leading-relaxed">
            <p>
              I dived into the industry at a manufacturing company, building dashboards and web apps that people on the factory floor
              used every day. From there I moved into automation, building HubSpot and n8n workflows and putting
              LLMs to practical use. I have over {experienceYears} years of experience across the two.
            </p>
            <p>
              Alongside that I also build machine learning and computer vision projects, from safety equipment detection
              on CCTV to an OCR translator for Balinese. What I enjoy most is taking a slow, repetitive job and
              turning it into something people no longer have to think about.
            </p>
            <p>
              Outside of work, you can find me playing games, watching movies and anime, and listening to music.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
