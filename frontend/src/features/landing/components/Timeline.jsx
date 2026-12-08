import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

// Clips are [left%, width%], so the mock timeline stays fluid at every size.
const tracks = [
  { label: 'V1', color: 'var(--clipVideo)', clips: [[2, 20], [24, 36], [62, 26], [90, 10]] },
  { label: 'T1', color: 'var(--clipCaption)', clips: [[2, 18], [22, 24], [48, 28], [78, 18]] },
  { label: 'A1', color: 'var(--clipAudio)', clips: [[2, 96]] },
];

const Timeline = () => {
  const timelineRef = useRef(null);

  useLayoutEffect(() => {
    const timelineElement = timelineRef.current;
    if (!timelineElement) return undefined;

    // Respect the visitor's operating-system reduced-motion preference.
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const context = gsap.context(() => {
      gsap.fromTo(
        '.timeline__playhead',
        { left: '2%' },
        {
          left: '98%',
          duration: 7,
          ease: 'none',
          repeat: -1,
          yoyo: true,
          repeatDelay: 0.35,
        },
      );

      gsap.fromTo(
        '.timeline__clip',
        { scaleX: 0.72, opacity: 0.45 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power2.out',
          delay: 0.15,
        },
      );
    }, timelineElement);

    return () => context.revert();
  }, []);

  return (
    <div className="timeline" aria-label="Multitrack timeline" ref={timelineRef}>
      <span className="timeline__playhead" aria-hidden="true" />
      {tracks.map((track) => (
        <div className="timeline__track" key={track.label}>
          <span className="timeline__label">{track.label}</span>
          <div className="timeline__lane">
            {track.clips.map(([left, width], index) => (
              <span
                key={index}
                className="timeline__clip"
                style={{ left: `${left}%`, width: `${width}%`, background: track.color }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
