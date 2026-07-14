import { useState } from 'react';
import { Send, Loader2, CheckCircle2 } from 'lucide-react';
import { showToast } from '../ui/Toast';
import { useBookings } from '../../context/AppContexts';

const shifts = [
  { value: 'Shift 1 · 6 AM–11 AM · ₹450', label: 'Shift 1 · 6 AM–11 AM · ₹450' },
  { value: 'Shift 2 · 8 AM–5/6 PM · ₹700', label: 'Shift 2 · 8 AM–5/6 PM · ₹700' },
  { value: 'Shift 3 · 9 AM–5/6 PM · ₹650', label: 'Shift 3 · 9 AM–5/6 PM · ₹650' },
  { value: 'Shift 4 · 10 AM–6 PM · ₹700', label: 'Shift 4 · 10 AM–6 PM · ₹700' },
  { value: 'Shift 5 · 3 PM–8 PM · ₹450', label: 'Shift 5 · 3 PM–8 PM · ₹450' },
  { value: 'Full Day · 6 AM–8 PM · ₹900', label: 'Full Day · 6 AM–8 PM · ₹900' },
];

export function EnquiryForm({ onClose }: { onClose?: () => void }) {
  const { addBooking } = useBookings();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [shift, setShift] = useState('');
  const [category, setCategory] = useState('Boys');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Apna naam bharein.';
    if (!/^\d{10}$/.test(phone.trim())) next.phone = '10-digit mobile number bharein.';
    if (!shift) next.shift = 'Apni preferred shift select karein.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const clear = (key: string) => setErrors(current => ({ ...current, [key]: '' }));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const cleanedPhone = phone.trim();
    try {
      addBooking({ name: name.trim(), phone: cleanedPhone, shift, category });
      const waMessage = `Hello APEX Library!%0A%0A*Seat Enquiry*%0A━━━━━━━━━━━━━━━%0A👤 Naam: ${encodeURIComponent(name.trim())}%0A📱 Mobile: ${cleanedPhone}%0A🕐 Shift: ${encodeURIComponent(shift)}%0A🏷️ Category: ${category}%0A💬 Message: ${encodeURIComponent(message.trim() || 'N/A')}%0A━━━━━━━━━━━━━━━%0APlease seat availability confirm karein.`;
      showToast('success', 'Enquiry saved — WhatsApp is opening for confirmation.');
      await new Promise(resolve => window.setTimeout(resolve, 450));
      window.open(`https://wa.me/916393361125?text=${waMessage}`, '_blank', 'noopener,noreferrer');
      onClose?.();
    } catch {
      showToast('error', 'Enquiry save nahi ho saki. Please phir se try karein.');
    } finally { setSubmitting(false); }
  };

  const field = (hasError?: boolean) => `input-cosmic ${hasError ? '!border-rose-400/75' : ''}`;
  return (
    <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
      <div><label htmlFor="enquiry-name" className="block text-[11px] uppercase tracking-[.12em] font-bold text-white/55 mb-1.5">Aapka naam</label><input id="enquiry-name" autoComplete="name" value={name} onChange={e => { setName(e.target.value); clear('name'); }} placeholder="Full name" className={field(!!errors.name)} />{errors.name && <p className="mt-1 text-xs text-rose-300">{errors.name}</p>}</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label htmlFor="enquiry-phone" className="block text-[11px] uppercase tracking-[.12em] font-bold text-white/55 mb-1.5">Mobile number</label><input id="enquiry-phone" autoComplete="tel" inputMode="numeric" maxLength={10} value={phone} onChange={e => { setPhone(e.target.value.replace(/\D/g, '')); clear('phone'); }} placeholder="10-digit number" className={field(!!errors.phone)} />{errors.phone && <p className="mt-1 text-xs text-rose-300">{errors.phone}</p>}</div>
        <div><label htmlFor="enquiry-category" className="block text-[11px] uppercase tracking-[.12em] font-bold text-white/55 mb-1.5">Section</label><select id="enquiry-category" value={category} onChange={e => setCategory(e.target.value)} className={field()}><option>Boys</option><option>Girls</option></select></div>
      </div>
      <div><label htmlFor="enquiry-shift" className="block text-[11px] uppercase tracking-[.12em] font-bold text-white/55 mb-1.5">Preferred shift</label><select id="enquiry-shift" value={shift} onChange={e => { setShift(e.target.value); clear('shift'); }} className={field(!!errors.shift)}><option value="">Select a shift</option>{shifts.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}</select>{errors.shift && <p className="mt-1 text-xs text-rose-300">{errors.shift}</p>}</div>
      <div><label htmlFor="enquiry-message" className="block text-[11px] uppercase tracking-[.12em] font-bold text-white/55 mb-1.5">Message <span className="normal-case tracking-normal font-normal">(optional)</span></label><textarea id="enquiry-message" value={message} onChange={e => setMessage(e.target.value)} rows={3} placeholder="Koi specific question?" className={`${field()} resize-none`} /></div>
      <div className="rounded-xl p-3 bg-emerald-400/[.07] border border-emerald-400/15 flex gap-2 text-[11px] leading-relaxed text-emerald-100/75"><CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-300" />Submit karne ke baad WhatsApp open hoga, jahan aap enquiry confirm kar sakte hain.</div>
      <button type="submit" disabled={submitting} className="w-full btn-accent inline-flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"><>{submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}</>{submitting ? 'Saving enquiry...' : 'Continue on WhatsApp'}</button>
    </form>
  );
}
