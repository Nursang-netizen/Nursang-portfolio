// src/components/JourneyBackground.jsx - FAST VERSION
import { useRef, useEffect } from 'react';
import everestBg from '../assets/everest-bg.webp';

export const JourneyBackground = () => {
  const bgRef = useRef();

  useEffect(() => {
    // Preload
    new Image().src = everestBg;

    const handleScroll = () => {
      if (!bgRef.current) return;
      const scrolled = window.pageYOffset;
      const progress = Math.min(scrolled / 2000, 1); // Faster response
      bgRef.current.style.backgroundPosition = `center ${progress * 100}%`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div 
        ref={bgRef}
        className="fixed inset-0 -z-50 bg-cover bg-center"
        style={{
          backgroundImage: `url(${everestBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 0%',
          transform: 'translateZ(0)'
        }}
      />
      <div className="fixed inset-0 bg-black/50 -z-49" />
    </>
  );
};