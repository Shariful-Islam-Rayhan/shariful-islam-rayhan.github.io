import React from 'react';

export type SectionId = 'home' | 'works' | 'timeline' | 'about' | 'contact';

interface PuppetStageProps {
  activeSection: SectionId;
  scrollProgress: number; // 0..4 continuous fractional index across the 5 sections
}

const PUPPET_POSES: {
  id: SectionId;
  index: number;
  src: string;
  alt: string;
  idleClass: string;
}[] = [
  {
    id: 'home',
    index: 0,
    src: '/puppet/pose-1-hero.jpg',
    alt: 'Shariful Islam Rayhan 3D character waving hello',
    idleClass: 'puppet-idle-home',
  },
  {
    id: 'works',
    index: 1,
    src: '/puppet/pose-2-works.jpg',
    alt: 'Shariful Islam Rayhan 3D character working on laptop at desk',
    idleClass: 'puppet-idle-works',
  },
  {
    id: 'timeline',
    index: 2,
    src: '/puppet/pose-3-credentials.jpg',
    alt: 'Shariful Islam Rayhan 3D character holding coffee mug',
    idleClass: 'puppet-idle-timeline',
  },
  {
    id: 'about',
    index: 3,
    src: '/puppet/pose-4-about.jpg',
    alt: 'Shariful Islam Rayhan 3D character riding vintage bicycle',
    idleClass: 'puppet-idle-about',
  },
  {
    id: 'contact',
    index: 4,
    src: '/puppet/pose-5-contact.jpg',
    alt: 'Shariful Islam Rayhan 3D character wearing sunglasses making call me gesture',
    idleClass: 'puppet-idle-contact',
  },
];

export const PuppetStage: React.FC<PuppetStageProps> = ({
  activeSection,
  scrollProgress,
}) => {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 h-[42svh] lg:h-full lg:inset-y-0 lg:right-auto lg:w-[46%] pointer-events-none z-10 flex items-end lg:items-center justify-center overflow-hidden select-none"
      aria-hidden="true"
    >
      <div className="relative w-full h-full max-w-[340px] sm:max-w-[400px] lg:max-w-[560px] max-h-[560px] flex items-center justify-center">
        {PUPPET_POSES.map((pose) => {
          // Continuous distance from current scroll position (-4..+4)
          const delta = pose.index - scrollProgress;
          const absDelta = Math.abs(delta);
          const isActive = pose.id === activeSection;

          // Smooth scrubbed opacity & directional motion synced directly to scroll!
          const opacity = Math.max(0, 1 - absDelta * 1.35);
          const translateX = delta * -55; // enters from left/right smoothly as you scroll
          const translateY = delta * 36;
          const scale = 1 - Math.min(absDelta * 0.14, 0.22);
          const rotate = delta * -3.5;

          return (
            <div
              key={pose.id}
              style={{
                opacity,
                transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale}) rotate(${rotate}deg)`,
                transition: 'opacity 140ms linear, transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="absolute inset-0 flex items-end lg:items-center justify-center will-change-transform"
            >
              <img
                src={pose.src}
                alt={pose.alt}
                draggable={false}
                className={`w-full h-full object-contain object-bottom lg:object-center mix-blend-multiply ${
                  isActive ? pose.idleClass : ''
                }`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
