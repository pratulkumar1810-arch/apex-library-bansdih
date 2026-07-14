import { useEffect, useState, useCallback, useRef } from 'react';

export function useHaptic() {
  const trigger = useCallback((pattern: number | number[] = 10) => {
    if ('vibrate' in navigator) navigator.vibrate(pattern);
  }, []);
  return { trigger };
}

export function useGesture(onSwipeLeft?: () => void, onSwipeRight?: () => void, onSwipeUp?: () => void, onSwipeDown?: () => void) {
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);
  const threshold = 50;
  const handleTouchStart = useCallback((e: TouchEvent) => {
    setTouchStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  }, []);
  const handleTouchEnd = useCallback((e: TouchEvent) => {
    if (!touchStart) return;
    const deltaX = e.changedTouches[0].clientX - touchStart.x;
    const deltaY = e.changedTouches[0].clientY - touchStart.y;
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      if (Math.abs(deltaX) > threshold) { if (deltaX > 0) onSwipeRight?.(); else onSwipeLeft?.(); }
    } else {
      if (Math.abs(deltaY) > threshold) { if (deltaY > 0) onSwipeDown?.(); else onSwipeUp?.(); }
    }
    setTouchStart(null);
  }, [touchStart, onSwipeLeft, onSwipeRight, onSwipeUp, onSwipeDown]);
  useEffect(() => {
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => { document.removeEventListener('touchstart', handleTouchStart); document.removeEventListener('touchend', handleTouchEnd); };
  }, [handleTouchStart, handleTouchEnd]);
}

export function useAnimatedCounter(target: number, duration = 1500, startOnView = true) {
  const [current, setCurrent] = useState(0);
  const [hasStarted, setHasStarted] = useState(!startOnView);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!startOnView || hasStarted || !ref.current) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setHasStarted(true); observer.disconnect(); } }, { threshold: 0.5 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [startOnView, hasStarted]);
  useEffect(() => {
    if (!hasStarted) return;
    const startTime = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [target, duration, hasStarted]);
  return { current, ref };
}

export function useInView(threshold = 0.1) {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setIsInView(true); obs.disconnect(); } }, { threshold });
    obs.observe(el); return () => obs.disconnect();
  }, [threshold]);
  return { ref, isInView };
}

export async function requestPushNotification() {
  if (!('Notification' in window)) return false;
  const p = await Notification.requestPermission(); return p === 'granted';
}

export function sendPushNotification(title: string, body: string) {
  if ('Notification' in window && Notification.permission === 'granted') new Notification(title, { body });
}
