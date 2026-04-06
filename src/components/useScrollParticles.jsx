import { useEffect } from 'react';

const useScrollParticles = () => {
  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      const scrollPosOnScreen = scrollPercent * window.innerHeight;

      // Create particle element
      const particle = document.createElement('div');
      particle.className = 'scroll-particle';
      
      // Position it near the right edge (scrollbar area)
      particle.style.top = `${scrollPosOnScreen}px`;
      particle.style.right = `${Math.random() * 15}px`; // Slight jitter

      document.body.appendChild(particle);

      // Clean up the element after animation ends
      setTimeout(() => {
        particle.remove();
      }, 800);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
};

export default useScrollParticles