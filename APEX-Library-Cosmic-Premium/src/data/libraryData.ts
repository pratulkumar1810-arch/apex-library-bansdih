// ============================================
// APEX Library — All Data (Easy to Update!)
// ============================================

export interface SeatInfo {
  category: string;
  total: number;
  occupied: number;
  icon: string;
  color: string;
}

export interface ShiftInfo {
  id: number;
  name: string;
  time: string;
  duration: string;
  fixedSeat: boolean;
  price: number;
  totalSeats: number;
  occupiedSeats: number;
  bestFor: string;
  featured?: boolean;
}

export interface Notice {
  id: number;
  title: string;
  date: string;
  type: 'info' | 'urgent' | 'event';
  message: string;
}

export interface CalendarEvent {
  id: number;
  title: string;
  date: string;
  time: string;
  type: 'workshop' | 'seminar' | 'test' | 'holiday';
  description: string;
}

export interface Testimonial {
  name: string;
  exam: string;
  shift: string;
  rating: number;
  text: string;
  avatar: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export const seats: SeatInfo[] = [
  { category: 'Boys', total: 55, occupied: 43, icon: '👨‍🎓', color: '#2563eb' },
  { category: 'Girls', total: 21, occupied: 16, icon: '👩‍🎓', color: '#db2777' },
];

export const shifts: ShiftInfo[] = [
  { id: 1, name: 'Shift 1', time: '06:00 AM – 11:00 AM', duration: '5 Hours', fixedSeat: false, price: 450, totalSeats: 15, occupiedSeats: 12, bestFor: 'Early risers' },
  { id: 2, name: 'Shift 2 ⭐', time: '08:00 AM – 05/06 PM', duration: '9–10 Hours', fixedSeat: true, price: 700, totalSeats: 20, occupiedSeats: 18, bestFor: 'Full-time aspirants', featured: true },
  { id: 3, name: 'Shift 3', time: '09:00 AM – 05/6 PM', duration: '8–9 Hours', fixedSeat: true, price: 650, totalSeats: 15, occupiedSeats: 11, bestFor: 'Regular day students' },
  { id: 4, name: 'Shift 4', time: '10:00 AM – 06:00 PM', duration: '8 Hours', fixedSeat: true, price: 700, totalSeats: 15, occupiedSeats: 10, bestFor: 'Professional routine' },
  { id: 5, name: 'Shift 5', time: '03:00 PM – 08:00 PM', duration: '5 Hours', fixedSeat: false, price: 450, totalSeats: 11, occupiedSeats: 7, bestFor: 'Evening batch' },
  { id: 6, name: 'Full Day 🔥', time: '06:00 AM – 08:00 PM', duration: '14 Hours', fixedSeat: true, price: 900, totalSeats: 0, occupiedSeats: 0, bestFor: 'Ultra-dedicated', featured: true },
];

export const notices: Notice[] = [
  { id: 1, title: '🎉 New AC Installed!', date: '2025-01-15', type: 'info', message: 'Library mein naya AC install ho gaya hai!' },
  { id: 2, title: '⚠️ Shift 2 Almost Full!', date: '2025-01-14', type: 'urgent', message: 'Shift 2 mein sirf 2 seats bachi hain!' },
  { id: 3, title: '📝 Mock Test Series', date: '2025-01-20', type: 'event', message: 'Free mock test series shuru ho rahi hai.' },
];

export const calendarEvents: CalendarEvent[] = [
  { id: 1, title: 'UPSC Workshop', date: '2025-01-25', time: '10:00 AM', type: 'workshop', description: 'UPSC preparation strategy session' },
  { id: 2, title: 'NEET Seminar', date: '2025-01-28', time: '2:00 PM', type: 'seminar', description: 'Medical entrance exam guidance' },
  { id: 3, title: 'Weekly Mock Test', date: '2025-01-26', time: '9:00 AM', type: 'test', description: 'All subjects mock test' },
  { id: 4, title: 'Republic Day Holiday', date: '2025-01-26', time: 'All Day', type: 'holiday', description: 'Library will remain closed' },
];

export const testimonials: Testimonial[] = [
  { name: 'Rahul Kumar', exam: 'UPSC Aspirant', shift: 'Shift 2', rating: 5, text: 'APEX Library ne meri UPSC preparation ko ek naya direction diya. Best library in Ballia!', avatar: 'R' },
  { name: 'Priya Singh', exam: 'NEET Aspirant', shift: 'Shift 3', rating: 5, text: 'Girls section alag aur safe hai. WiFi super fast hai aur AC environment mein padhne mein maza aata hai.', avatar: 'P' },
  { name: 'Amit Yadav', exam: 'SSC Aspirant', shift: 'Shift 5', rating: 5, text: '₹450 mein itni acchi facility — kahi nahi milega. Perfect timing for college students!', avatar: 'A' },
];

export const faqs: FAQ[] = [
  { question: 'Kya bina visit ke online admission ho sakta hai?', answer: 'Abhi ke liye admission process library visit se hoti hai. Haan, aap pehle WhatsApp/call se seat availability confirm kar sakte ho.' },
  { question: 'Kitne documents laane padte hain?', answer: 'Sirf 2 documents: Aadhaar Card (original + photocopy) aur 2 passport size photos.' },
  { question: 'Kya mid-month mein bhi join kar sakte hain?', answer: 'Haan, kisi bhi din join kar sakte ho. Mid-month joining par fees proportional calculate hogi.' },
  { question: 'Payment mode kya hai?', answer: 'Cash aur UPI/online payment dono accepted hain.' },
  { question: 'Fixed seat kab milegi?', answer: 'Fixed seat sirf 8+ hours wale shifts (Shift 2, 3, 4 aur Full Day) ke members ko milti hai.' },
  { question: 'Girls ke liye kya alag facilities hain?', answer: 'Girls ke liye 21 dedicated seats reserved hain. CCTV surveillance se safe environment ensure kiya jaata hai.' },
];

export function getAvailableSeats(seatList: SeatInfo[]): number {
  return seatList.reduce((sum, s) => sum + (s.total - s.occupied), 0);
}

export function getOccupancyPercent(seat: SeatInfo): number {
  return Math.round((seat.occupied / seat.total) * 100);
}

export function getSeatStatus(seat: SeatInfo): 'available' | 'filling' | 'almost-full' {
  const pct = getOccupancyPercent(seat);
  if (pct <= 75) return 'available';
  if (pct <= 90) return 'filling';
  return 'almost-full';
}
