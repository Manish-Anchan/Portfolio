'use client';

import {useEffect} from 'react';

export default function Reveal(){
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll('.sectionTitle, #work details, .split').forEach(el => {
      if (el.getBoundingClientRect().top >= window.innerHeight) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return null;
}
