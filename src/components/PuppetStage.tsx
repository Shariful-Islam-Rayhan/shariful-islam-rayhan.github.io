import React from 'react';

export type SectionId = 'home' | 'works' | 'timeline' | 'about' | 'contact';

interface PuppetStageProps {
  activeSection: SectionId;
}

const PUPPET_POSES: { id: SectionId; src: string; alt: string }[] = [
  {
    id: 'home',
    src: '/puppet/pose-1-hero.jpg',
    alt: 'Shariful Islam Rayhan 3D character waving hello',
  },
  {
    id: 'works',
    src: '/puppet/pose-2-works.jpg',
    alt: 'Shariful Islam Rayhan 3D character working on laptop at desk',
  },
  {
    id: 'timeline',
    src: '/puppet/pose-3-credentials.jpg',
    alt: 'Shariful Islam Rayhan 3D character holding coffee mug',
  },
  {
    id: 'about',
    src: '/puppet/pose-4-about.jpg',
    alt: 'Shariful Islam Rayhan 3D character riding vintage bicycle',
  },
  {
    id: 'contact',
    src: '/puppet/pose-5-contact.jpg',
    alt: 'Shariful Islam Rayhan 3D character wearing sunglasses making call me gesture',
  },
];

export const PuppetStage: React.FC<PuppetStageProps> = ({ activeSection }) => {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 h-[42svh] lg:h-full lg:inset-y-0 lg:right-auto lg:w-[46%] pointer-events-none z-10 flex items-end lg:items-center justify-center overflow-hidden select-none"
      aria-hidden="true"
    >
      <div className="relative w-full h-full max-w-[340px] sm:max-w-[400px] lg:max-w-[560px] max-h-[560px] flex items-center justify-center animate-puppet">
        {PUPPET_POSES.map((pose) => {
          const isActive = pose.id === activeSection;
          return (
            <img
              key={pose.id}
              src={pose.src}
              alt={pose.alt}
              draggable={false}
              className={`absolute inset-0 w-full h-full object-contain object-bottom lg:object-center mix-blend-multiply transition-all duration-1000 ease-in-out ${
                isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};
