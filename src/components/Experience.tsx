import { useState } from 'react';
import { SectionButton } from './ui/SectionButton';
import { experiences } from '../constants/experience';
import { ExperienceCard } from './ui/ExperienceCard';
import ScrollReveal from './ui/ScrollReveal';
import { pop } from '../lib/sounds';

interface ExperienceListProps {
  experiences: typeof experiences;
}

function ExperienceList({ experiences }: ExperienceListProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null); // All collapsed by default

  const handleToggle = (index: number) => {
    pop();
    setOpenIndex(openIndex === index ? null : index);
  };

  if (experiences.length === 0) {
    return (
      <div className="py-8 text-center">
        <p className="text-muted-foreground">No work experiences found.</p>
      </div>
    );
  }

  // Slice to only show the top 3 experiences on the homepage, matching ramx.in behavior
  const featuredExperiences = experiences.slice(0, 3);

  return (
    <div className="flex flex-col gap-0">
      {featuredExperiences.map((experience, index) => (
        <ScrollReveal key={index} delay={index * 0.15}>
          <ExperienceCard
            experience={experience}
            isOpen={openIndex === index}
            onClick={() => handleToggle(index)}
          />
        </ScrollReveal>
      ))}
    </div>
  );
}

const Experience = () => {
  return (
    <section id="experience" className="pt-4 pb-8 bg-background">
      <div className="max-w-[690px] mx-auto w-full px-6">
        <ScrollReveal className="mb-4">
          <h4 className="text-2xl md:text-2xl font-extrabold text-foreground text-left font-hanken">
            Experience
          </h4>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <ExperienceList experiences={experiences} />

          <div className="text-center mt-6">
            <SectionButton to="/experience" text="Show all experiences" icon={null} className="text-base sm:text-sm py-2 sm:py-1.5" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Experience;
