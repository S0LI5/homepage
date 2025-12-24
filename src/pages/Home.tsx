import React from 'react';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { Section } from '../components/Section';
import { Card } from '../components/Card';
import { Footer } from '../components/Footer';

import card1 from '../assets/card-1.jpg';
import card2 from '../assets/card-2.jpg';
import card3 from '../assets/card-3.jpg';
import card4 from '../assets/card-4.jpg';

export const Home: React.FC = () => {
  const continueWatching = [
    { id: 1, title: 'Career Foundations', image: card1, progress: 45 },
    { id: 2, title: 'Career Foundations', image: card2, progress: 70 },
    { id: 3, title: 'Career Foundations', image: card3, progress: 20 },
    { id: 4, title: 'Career Foundations', image: card4, progress: 90 },
    { id: 5, title: 'Career Foundations', image: card1, progress: 10 },
  ];

  const foundational = [
    { id: 1, title: 'Career Foundations', image: card2, tag: 'recently added' },
    { id: 2, title: 'Career Foundations', image: card3 },
    { id: 3, title: 'Career Foundations', image: card4, tag: 'recommended' },
    { id: 4, title: 'Career Foundations', image: card1 },
    { id: 5, title: 'Career Foundations', image: card2 },
    { id: 6, title: 'Career Foundations', image: card3 },
  ];

  const intermediate = [
    { id: 1, title: 'Career Foundations', image: card4 },
    { id: 2, title: 'Career Foundations', image: card1, tag: 'recently added' },
    { id: 3, title: 'Career Foundations', image: card2 },
    { id: 4, title: 'Career Foundations', image: card3 },
    { id: 5, title: 'Career Foundations', image: card4 },
  ];

  const staffPicks = [
    { id: 1, title: 'Career Foundations', image: card1 },
    { id: 2, title: 'Career Foundations', image: card2 },
    { id: 3, title: 'Career Foundations', image: card3 },
    { id: 4, title: 'Career Foundations', image: card4 },
    { id: 5, title: 'Career Foundations', image: card1 },
    { id: 6, title: 'Career Foundations', image: card2 },
    { id: 7, title: 'Career Foundations', image: card3 },
    { id: 8, title: 'Career Foundations', image: card4 },
    { id: 9, title: 'Career Foundations', image: card1 },
    { id: 10, title: 'Career Foundations', image: card2 },
  ];

  return (
    <div className="min-h-screen bg-[#222222] overflow-x-hidden">
      <Header />
      <Hero />
      
      <div className="relative z-10 -mt-20 pb-20 space-y-8">
        <Section title="Continue watching for Aditi">
          {continueWatching.map((item) => (
            <Card key={item.id} {...item} variant="wide" />
          ))}
        </Section>

        <Section title="Foundational Introduction">
          {foundational.map((item) => (
            <Card key={item.id} {...item} />
          ))}
        </Section>

        <Section title="Intermediate Applications">
          {intermediate.map((item) => (
            <Card key={item.id} {...item} />
          ))}
        </Section>

        <Section title="Staff Picks">
          {staffPicks.map((item, index) => (
            <Card key={item.id} {...item} rank={index + 1} />
          ))}
        </Section>

        <Section title="Because you watched career foundations">
          {continueWatching.map((item) => (
            <Card key={item.id} {...item} progress={undefined} />
          ))}
        </Section>
      </div>

      <Footer />
    </div>
  );
};
