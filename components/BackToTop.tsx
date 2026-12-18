'use client';
import { useEffect, useState } from 'react';
export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <button type='button' className={visible ? 'back-to-top visible' : 'back-to-top'} aria-label='Back to top' onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>;
}
