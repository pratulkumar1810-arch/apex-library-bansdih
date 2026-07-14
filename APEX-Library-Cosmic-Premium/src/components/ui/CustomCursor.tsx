import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const move = (event: MouseEvent) => setPosition({ x: event.clientX, y: event.clientY });
    const over = (event: MouseEvent) => { const node = event.target as HTMLElement; setHovering(Boolean(node.closest('a,button,input,select,textarea,[role="button"]'))); };
    window.addEventListener('mousemove', move, { passive: true }); document.addEventListener('mouseover', over);
    return () => { window.removeEventListener('mousemove', move); document.removeEventListener('mouseover', over); };
  }, []);
  return <div aria-hidden="true" className={`hidden md:block fixed pointer-events-none z-[99999] rounded-full border border-accent/80 mix-blend-screen transition-[width,height,margin] duration-150 ${hovering ? 'w-8 h-8 -ml-4 -mt-4 bg-accent/10' : 'w-4 h-4 -ml-2 -mt-2'}`} style={{ left: position.x, top: position.y }} />;
}
