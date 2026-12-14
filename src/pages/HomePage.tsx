import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/home/Hero';
import CurrentlyWorkingOn from '../components/home/CurrentlyWorkingOn';
import SelectedWork from '../components/home/SelectedWork';
import ExperienceTimeline from '../components/experience/ExperienceTimeline';
import Services from '../components/home/Services';
import ContactCTA from '../components/home/ContactCTA';
import SkillSet from '../components/home/SkillSet';

const HomePage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Siva Gireeswaran | AI & Full-Stack Product Engineer</title>
        <meta name="description" content="Siva Gireeswaran builds AI products, data systems, and full-stack experiences that turn complex problems into useful software." />
      </Helmet>
      
      <Hero />
      <CurrentlyWorkingOn />
      <SelectedWork />
      <ExperienceTimeline />
      <SkillSet />
      <Services />
      <ContactCTA />
    </>
  );
};

export default HomePage;
