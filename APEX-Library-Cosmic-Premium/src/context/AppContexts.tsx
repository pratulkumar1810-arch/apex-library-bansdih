import type { ReactNode } from 'react';
import { useState, useEffect, useCallback, useMemo, createContext, useContext } from 'react';

// ── Theme Context ──
interface ThemeContextType { isDark: boolean; toggleTheme: () => void; }
const ThemeContext = createContext<ThemeContextType>({ isDark: false, toggleTheme: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(() => { try { return localStorage.getItem('apex-theme') === 'dark'; } catch { return false; } });
  useEffect(() => { document.body.classList.toggle('dark', isDark); try { localStorage.setItem('apex-theme', isDark ? 'dark' : 'light'); } catch {} }, [isDark]);
  const toggleTheme = useCallback(() => setIsDark(prev => !prev), []);
  return <ThemeContext.Provider value={{ isDark, toggleTheme }}>{children}</ThemeContext.Provider>;
}
export function useTheme() { return useContext(ThemeContext); }

// ── Seat Context ──
export interface SeatData { category: string; total: number; occupied: number; icon: string; color: string; }
interface SeatContextType { seats: SeatData[]; updateSeat: (category: string, occupied: number) => void; totalAvailable: number; totalSeats: number; }
const defaultSeats: SeatData[] = [
  { category: 'Boys', total: 55, occupied: 43, icon: '👨‍🎓', color: '#2563eb' },
  { category: 'Girls', total: 21, occupied: 16, icon: '👩‍🎓', color: '#db2777' },
];
const SeatContext = createContext<SeatContextType>({ seats: defaultSeats, updateSeat: () => {}, totalAvailable: 17, totalSeats: 76 });

export function SeatProvider({ children }: { children: ReactNode }) {
  const [seats, setSeats] = useState<SeatData[]>(() => { try { const s = localStorage.getItem('apex-seats'); return s ? JSON.parse(s) : defaultSeats; } catch { return defaultSeats; } });
  useEffect(() => { try { localStorage.setItem('apex-seats', JSON.stringify(seats)); } catch {} }, [seats]);
  const updateSeat = useCallback((category: string, occupied: number) => {
    setSeats(prev => prev.map(s => s.category === category ? { ...s, occupied: Math.max(0, Math.min(occupied, s.total)) } : s));
  }, []);
  const totalAvailable = useMemo(() => seats.reduce((sum, s) => sum + (s.total - s.occupied), 0), [seats]);
  const totalSeats = useMemo(() => seats.reduce((sum, s) => sum + s.total, 0), [seats]);
  return <SeatContext.Provider value={{ seats, updateSeat, totalAvailable, totalSeats }}>{children}</SeatContext.Provider>;
}
export function useSeats() { return useContext(SeatContext); }

// ── Booking Context ──
export interface Booking { id: string; name: string; phone: string; shift: string; category: string; status: 'pending' | 'confirmed' | 'cancelled'; date: string; referralCode?: string; }
interface BookingContextType { bookings: Booking[]; addBooking: (b: Omit<Booking, 'id' | 'status' | 'date'>) => void; cancelBooking: (id: string) => void; updateBookingStatus: (id: string, status: Booking['status']) => void; getReferralCode: () => string; }
const BookingContext = createContext<BookingContextType>({ bookings: [], addBooking: () => {}, cancelBooking: () => {}, updateBookingStatus: () => {}, getReferralCode: () => '' });

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(() => { try { const s = localStorage.getItem('apex-bookings'); return s ? JSON.parse(s) : []; } catch { return []; } });
  const myReferralCode = useMemo(() => { try { const s = localStorage.getItem('apex-referral'); return s || `APEX${Math.random().toString(36).substring(2, 8).toUpperCase()}`; } catch { return `APEX${Date.now().toString(36).toUpperCase()}`; } }, []);
  useEffect(() => { try { localStorage.setItem('apex-bookings', JSON.stringify(bookings)); localStorage.setItem('apex-referral', myReferralCode); } catch {} }, [bookings, myReferralCode]);
  const addBooking = useCallback((b: Omit<Booking, 'id' | 'status' | 'date'>) => {
    setBookings(prev => [...prev, { ...b, id: `BK${Date.now()}`, status: 'pending', date: new Date().toISOString() }]);
  }, []);
  const cancelBooking = useCallback((id: string) => { setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'cancelled' as const } : b)); }, []);
  const updateBookingStatus = useCallback((id: string, status: Booking['status']) => { setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b)); }, []);
  return <BookingContext.Provider value={{ bookings, addBooking, cancelBooking, updateBookingStatus, getReferralCode: () => myReferralCode }}>{children}</BookingContext.Provider>;
}
export function useBookings() { return useContext(BookingContext); }

// ── Offline Context ──
interface OfflineContextType { isOnline: boolean; lastSync: string | null; }
const OfflineContext = createContext<OfflineContextType>({ isOnline: true, lastSync: null });
export function OfflineProvider({ children }: { children: ReactNode }) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [lastSync, setLastSync] = useState<string | null>(null);
  useEffect(() => {
    const on = () => { setIsOnline(true); setLastSync(new Date().toISOString()); };
    const off = () => setIsOnline(false);
    window.addEventListener('online', on); window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);
  return <OfflineContext.Provider value={{ isOnline, lastSync }}>{children}</OfflineContext.Provider>;
}
export function useOffline() { return useContext(OfflineContext); }
