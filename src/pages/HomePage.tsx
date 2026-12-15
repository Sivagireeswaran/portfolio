import React from 'react';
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
