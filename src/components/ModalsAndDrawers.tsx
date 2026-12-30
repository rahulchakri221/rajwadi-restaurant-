import { useState, type FormEvent } from 'react';
import { X, Minus, Plus, Check, Copy, Star, Trash2, Phone } from 'lucide-react';
import { RESTAURANT_INFO, type ReviewItem } from '../data/restaurant';

export interface BagLineItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  jainAvailable: boolean;
}

/* ---------- Reservation Modal ---------- */
interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
}

export function ReservationModal({ open, onClose }: ReservationModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('4');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('19:30');
  const [preference, setPreference] = useState('Dine-in');
  const [jainNote, setJainNote] = useState(false);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const refCode = `RJ-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(refCode);
  };

  const resetAndClose = () => {
    setConfirmedRef(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060C0A]/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reserve-title"
    >
      <div className="w-full max-w-lg bg-[#0E1B17] text-[#F6F2EA] border border-[#233A33] rounded-[2px] p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#1D302A]">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF6A]">Table Inquiry</p>
            <h3 id="reserve-title" className="mt-1 font-display text-3xl text-[#F6F2EA]">
              Find a Table
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="w-10 h-10 flex items-center justify-center text-[#A4B2AC] hover:text-[#F6F2EA] cursor-pointer"
            aria-label="Close reservation dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedRef ? (
          <div className="py-8 text-center">
            <div className="mx-auto w-12 h-12 flex items-center justify-center border border-[#D4AF6A] text-[#D4AF6A] rounded-[2px]">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="mt-5 font-display text-3xl text-[#F6F2EA]">Request Saved</h4>
            <p className="mt-2 text-sm text-[#B2BEB9] tabular">
              Reference {confirmedRef} · {guests} guests · {date} at {time} ({preference})
            </p>
            {jainNote && (
              <p className="mt-2 text-xs font-medium text-[#D4AF6A]">Jain kitchen note included.</p>
            )}
            <p className="mt-5 text-xs text-[#9AA8A2] leading-relaxed">
              For immediate table confirmation, please call our front desk directly at{' '}
              <a
                href={`tel:${RESTAURANT_INFO.phoneTel}`}
                className="text-[#E5C88D] font-semibold underline tabular"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-7 px-6 py-2.5 text-xs font-semibold rounded-[2px] text-[#0B1512] bg-[#D4AF6A] hover:bg-[#E5C88D] transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="res-name" className="block text-xs text-[#A4B2AC] mb-1.5">
                  Full Name
                </label>
                <input
                  id="res-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 bg-[#0B1512] border border-[#243C35] rounded-[2px] text-sm text-[#F6F2EA] placeholder:text-[#667872]"
                />
              </div>
              <div>
                <label htmlFor="res-phone" className="block text-xs text-[#A4B2AC] mb-1.5">
                  Phone Number
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 98765 43210"
                  className="w-full px-3.5 py-2.5 bg-[#0B1512] border border-[#243C35] rounded-[2px] text-sm text-[#F6F2EA] placeholder:text-[#667872] tabular"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label htmlFor="res-guests" className="block text-xs text-[#A4B2AC] mb-1.5">
                  Guests
                </label>
                <select
                  id="res-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#0B1512] border border-[#243C35] rounded-[2px] text-sm text-[#F6F2EA] tabular"
                >
                  {['1', '2', '3', '4', '5', '6', '8', '10+'].map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="res-date" className="block text-xs text-[#A4B2AC] mb-1.5">
                  Date
                </label>
                <input
                  id="res-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-2.5 py-2.5 bg-[#0B1512] border border-[#243C35] rounded-[2px] text-xs text-[#F6F2EA] tabular"
                />
              </div>
              <div>
                <label htmlFor="res-time" className="block text-xs text-[#A4B2AC] mb-1.5">
                  Time
                </label>
                <select
                  id="res-time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#0B1512] border border-[#243C35] rounded-[2px] text-sm text-[#F6F2EA] tabular"
                >
                  {['12:30', '13:15', '14:00', '18:30', '19:30', '20:15', '21:00', '21:45'].map(
                    (t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ),
                  )}
                </select>
              </div>
            </div>

            <div>
              <span className="block text-xs text-[#A4B2AC] mb-1.5">Service Preference</span>
              <div className="grid grid-cols-3 gap-2">
                {['Dine-in', 'Drive-through', 'Delivery'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setPreference(opt)}
                    className={`py-2 text-xs font-medium rounded-[2px] border transition-colors cursor-pointer ${
                      preference === opt
                        ? 'bg-[#D4AF6A] border-[#D4AF6A] text-[#0B1512]'
                        : 'bg-[#0B1512] border-[#243C35] text-[#C2CCC8] hover:border-[#D4AF6A]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={jainNote}
                onChange={(e) => setJainNote(e.target.checked)}
                className="w-4 h-4 accent-[#D4AF6A]"
              />
              <span className="text-xs text-[#C2CCC8]">
                Prepare strictly Jain (no onion, garlic, or root vegetables)
              </span>
            </label>

            <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#1D302A]">
              <a
                href={`tel:${RESTAURANT_INFO.phoneTel}`}
                className="inline-flex items-center gap-2 text-xs text-[#B2BEB9] hover:text-[#E5C88D] tabular"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF6A]" />
                Call {RESTAURANT_INFO.phoneDisplay}
              </a>
              <button
                type="submit"
                className="px-6 py-2.5 text-xs font-semibold tracking-[0.05em] rounded-[2px] text-[#0B1512] bg-[#D4AF6A] hover:bg-[#E5C88D] transition-colors cursor-pointer"
              >
                Request Reservation
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* ---------- Order Bag Drawer ---------- */
interface OrderBagDrawerProps {
  open: boolean;
  items: BagLineItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function OrderBagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: OrderBagDrawerProps) {
  const [jainPreferred, setJainPreferred] = useState(false);
  const [copiedOrder, setCopiedOrder] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCopySummary = async () => {
    const lines = items.map((i) => `${i.qty}× ${i.name} — ₹${i.price * i.qty}`);
    const text = [
      `Order Inquiry · ${RESTAURANT_INFO.name}`,
      ...lines,
      `Estimated Subtotal: ₹${subtotal}`,
      jainPreferred ? 'Preference: Jain Preparation Requested' : '',
      `Phone: ${RESTAURANT_INFO.phoneDisplay}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedOrder(true);
      setTimeout(() => setCopiedOrder(false), 2400);
    } catch {
      setCopiedOrder(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#060C0A]/75"
      role="dialog"
      aria-modal="true"
      aria-label="Order bag"
    >
      <div className="w-full max-w-md bg-[#0E1B17] text-[#F6F2EA] border-l border-[#233A33] h-full flex flex-col shadow-2xl">
        <div className="px-6 py-5 border-b border-[#1D302A] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF6A]">
              Pickup &amp; Delivery List
            </p>
            <h3 className="font-display text-2xl text-[#F6F2EA]">Your Order Bag</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center text-[#A4B2AC] hover:text-[#F6F2EA] cursor-pointer"
            aria-label="Close order bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <p className="text-sm text-[#9AA8A2] py-12 text-center">
              Your order bag is empty. Add any dish from our menu to prepare a quick phone or
              drive-through order summary.
            </p>
          ) : (
            <ul className="divide-y divide-[#1A2B26]">
              {items.map((item) => (
                <li key={item.id} className="py-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#F6F2EA] truncate">{item.name}</p>
                    <p className="text-xs text-[#9AA8A2] tabular mt-0.5">
                      ₹{item.price} each
                      {item.jainAvailable ? ' · Jain option' : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="w-7 h-7 flex items-center justify-center bg-[#0B1512] border border-[#243C35] rounded-[2px] text-[#F6F2EA] hover:border-[#D4AF6A] cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-5 text-center text-xs font-semibold tabular text-[#F6F2EA]">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="w-7 h-7 flex items-center justify-center bg-[#0B1512] border border-[#243C35] rounded-[2px] text-[#F6F2EA] hover:border-[#D4AF6A] cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="ml-1 w-7 h-7 flex items-center justify-center text-[#84958E] hover:text-[#E07A5F] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#1D302A] bg-[#0B1512] space-y-4">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={jainPreferred}
                onChange={(e) => setJainPreferred(e.target.checked)}
                className="w-4 h-4 accent-[#D4AF6A]"
              />
              <span className="text-xs text-[#C2CCC8]">Request Jain preparation where available</span>
            </label>

            <div className="flex items-baseline justify-between text-sm">
              <span className="text-[#9AA8A2]">Estimated Subtotal</span>
              <span className="text-xl font-semibold text-[#E5C88D] tabular">₹{subtotal}</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium rounded-[2px] border border-[#2C443C] text-[#F6F2EA] hover:border-[#D4AF6A] transition-colors cursor-pointer"
              >
                {copiedOrder ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#8AB678]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy List
                  </>
                )}
              </button>
              <a
                href={`tel:${RESTAURANT_INFO.phoneTel}`}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold rounded-[2px] bg-[#D4AF6A] text-[#0B1512] hover:bg-[#E5C88D] transition-colors tabular"
              >
                <Phone className="w-3.5 h-3.5" />
                Call to Order
              </a>
            </div>

            <button
              type="button"
              onClick={onClear}
              className="w-full text-center text-[11px] text-[#8D9D97] hover:text-[#F6F2EA] cursor-pointer"
            >
              Clear bag
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Share Modal ---------- */
interface ShareModalProps {
  open: boolean;
  onClose: () => void;
}

export function ShareModal({ open, onClose }: ShareModalProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  if (!open) return null;

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060C0A]/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-title"
    >
      <div className="w-full max-w-md bg-[#0E1B17] text-[#F6F2EA] border border-[#233A33] rounded-[2px] p-6 sm:p-7 shadow-2xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#1D302A]">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF6A]">Send to Phone</p>
            <h3 id="share-title" className="mt-1 font-display text-2xl text-[#F6F2EA]">
              Share Rajwadi Restaurant
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center text-[#A4B2AC] hover:text-[#F6F2EA] cursor-pointer"
            aria-label="Close share dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {[
            { key: 'phone', label: 'Phone Number', value: RESTAURANT_INFO.phoneDisplay },
            { key: 'address', label: 'Address', value: RESTAURANT_INFO.fullAddress },
            { key: 'plus', label: 'Plus Code', value: RESTAURANT_INFO.plusCode },
            { key: 'site', label: 'Website', value: RESTAURANT_INFO.websiteUrl },
          ].map((row) => (
            <div
              key={row.key}
              className="p-3.5 bg-[#0B1512] border border-[#1D302A] rounded-[2px] flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="text-[11px] text-[#9AA8A2]">{row.label}</p>
                <p className="text-xs font-medium text-[#F6F2EA] truncate mt-0.5 tabular">
                  {row.value}
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyText(row.key, row.value)}
                className="px-3 py-1.5 text-xs font-medium rounded-[2px] text-[#E5C88D] border border-[#2C443C] hover:border-[#D4AF6A] shrink-0 cursor-pointer"
              >
                {copiedField === row.key ? 'Copied' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Write Review Modal ---------- */
interface WriteReviewModalProps {
  open: boolean;
  onClose: () => void;
  onAddReview: (review: ReviewItem) => void;
}

export function WriteReviewModal({ open, onClose, onAddReview }: WriteReviewModalProps) {
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [tag, setTag] = useState('North Indian');
  const [quote, setQuote] = useState('');

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !quote.trim()) return;
    onAddReview({
      id: `guest-${Date.now()}`,
      author: author.trim(),
      meta: 'Verified diner · Posted this session',
      timeAgo: 'just now',
      rating,
      tags: [tag],
      quote: quote.trim(),
    });
    setAuthor('');
    setRating(5);
    setQuote('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060C0A]/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-modal-title"
    >
      <div className="w-full max-w-md bg-[#0E1B17] text-[#F6F2EA] border border-[#233A33] rounded-[2px] p-6 sm:p-7 shadow-2xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#1D302A]">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF6A]">Guestbook</p>
            <h3 id="review-modal-title" className="mt-1 font-display text-2xl text-[#F6F2EA]">
              Share Your Experience
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center text-[#A4B2AC] hover:text-[#F6F2EA] cursor-pointer"
            aria-label="Close review dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <span className="block text-xs text-[#A4B2AC] mb-2">Rating</span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setRating(s)}
                  aria-label={`Rate ${s} stars`}
                  className="p-1 cursor-pointer"
                >
                  <Star
                    className={`w-6 h-6 ${
                      s <= rating ? 'fill-[#D4AF6A] text-[#D4AF6A]' : 'text-[#314A42]'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="rev-name" className="block text-xs text-[#A4B2AC] mb-1.5">
                Your Name
              </label>
              <input
                id="rev-name"
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Ananya R."
                className="w-full px-3 py-2 bg-[#0B1512] border border-[#243C35] rounded-[2px] text-sm text-[#F6F2EA] placeholder:text-[#667872]"
              />
            </div>
            <div>
              <label htmlFor="rev-tag" className="block text-xs text-[#A4B2AC] mb-1.5">
                Highlight
              </label>
              <select
                id="rev-tag"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                className="w-full px-3 py-2 bg-[#0B1512] border border-[#243C35] rounded-[2px] text-sm text-[#F6F2EA]"
              >
                <option value="North Indian">North Indian</option>
                <option value="Dal Bati Churma">Dal Bati Churma</option>
                <option value="Pure Veg">Pure Veg</option>
                <option value="Methi Chaman">Methi Chaman</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="rev-quote" className="block text-xs text-[#A4B2AC] mb-1.5">
              Review
            </label>
            <textarea
              id="rev-quote"
              rows={4}
              required
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder="Tell future guests about your favorite dish, service, or ambiance..."
              className="w-full px-3 py-2 bg-[#0B1512] border border-[#243C35] rounded-[2px] text-sm text-[#F6F2EA] placeholder:text-[#667872] resize-none"
            />
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs text-[#A4B2AC] hover:text-[#F6F2EA] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold rounded-[2px] text-[#0B1512] bg-[#D4AF6A] hover:bg-[#E5C88D] transition-colors cursor-pointer"
            >
              Post Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
