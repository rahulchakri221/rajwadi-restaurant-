import { useState } from 'react';
import { Phone, MapPin, Globe, Clock, Copy, Check, Share2, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { RESTAURANT_INFO, WEEKLY_HOURS } from '../data/restaurant';

interface ContactSectionProps {
  onReserveClick: () => void;
  onShareClick: () => void;
}

export function ContactSection({ onReserveClick, onShareClick }: ContactSectionProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [hoursExpanded, setHoursExpanded] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(RESTAURANT_INFO.phoneDisplay);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <footer id="contact" className="border-t border-[#1A2B26] bg-[#0B1512] text-[#F6F2EA]">
      <div className="max-w-[1200px] mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF6A] mb-3">
              Visit Us in Nellore
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#F6F2EA] tracking-tight text-balance">
              Your Table Awaits at Rajwadi
            </h2>
            <p className="mt-2 font-telugu text-lg text-[#E5C88D]">
              {RESTAURANT_INFO.teluguName}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-[#AEBAB5] max-w-md">
              Join us opposite Archana Theatre at AC Centre for dine-in thalis, evening handi
              biryanis, express drive-through pickups, and wholesome Jain meals.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onReserveClick}
                className="px-6 py-3 text-xs font-semibold tracking-[0.06em] rounded-[2px] text-[#0B1512] bg-[#D4AF6A] hover:bg-[#E5C88D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Find a Table
              </button>
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium rounded-[2px] text-[#F6F2EA] border border-[#2C443C] hover:border-[#D4AF6A] transition-colors whitespace-nowrap shrink-0"
              >
                Directions
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={onShareClick}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium text-[#C2CCC8] hover:text-[#F6F2EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                Share
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 border-t lg:border-t-0 lg:border-l border-[#1D302A] pt-10 lg:pt-0 lg:pl-12">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#9AA8A2]">
                <Phone className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>Telephone</span>
              </div>
              <a
                href={`tel:${RESTAURANT_INFO.phoneTel}`}
                className="mt-2 block text-2xl font-medium text-[#F6F2EA] hover:text-[#E5C88D] transition-colors tabular"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#B2BEB9] hover:text-[#E5C88D] transition-colors cursor-pointer"
              >
                {copiedPhone ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#8AB678]" />
                    Number copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy number
                  </>
                )}
              </button>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs text-[#9AA8A2]">
                <Globe className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>Website</span>
              </div>
              <a
                href={RESTAURANT_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-base font-medium text-[#F6F2EA] hover:text-[#E5C88D] transition-colors"
              >
                {RESTAURANT_INFO.website}
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
              <p className="mt-2 text-xs text-[#92A19B]">
                Dine-in · Drive-through · Delivery
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs text-[#9AA8A2]">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>Address</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#E7E1D7]">
                {RESTAURANT_INFO.addressLine1}
                <br />
                {RESTAURANT_INFO.addressLine2}
              </p>
              <p className="mt-2 text-xs text-[#92A19B] tabular">
                Plus Code: {RESTAURANT_INFO.plusCode}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs text-[#9AA8A2]">
                <Clock className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>Hours</span>
              </div>
              <p className="mt-2 text-sm font-medium text-[#E7E1D7] tabular">
                {RESTAURANT_INFO.hoursStatus}
              </p>
              <button
                type="button"
                onClick={() => setHoursExpanded((prev) => !prev)}
                className="mt-2 inline-flex items-center gap-1 text-xs text-[#D4AF6A] hover:text-[#E5C88D] transition-colors cursor-pointer"
                aria-expanded={hoursExpanded}
              >
                {hoursExpanded ? 'Hide weekly hours' : 'See more hours'}
                {hoursExpanded ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>

              {hoursExpanded && (
                <ul className="mt-3 space-y-1.5 border-t border-[#1D302A] pt-3">
                  {WEEKLY_HOURS.map((entry) => (
                    <li
                      key={entry.day}
                      className="flex items-center justify-between gap-4 text-xs text-[#AEBAB5] tabular"
                    >
                      <span>{entry.day}</span>
                      <span>{entry.hours}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-[#1A2B26] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#8D9D97]">
          <p>
            © {new Date().getFullYear()} {RESTAURANT_INFO.name} · Women-owned · LGBTQ+ friendly
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#overview" className="hover:text-[#D4AF6A] transition-colors">
              Overview
            </a>
            <a href="#menu" className="hover:text-[#D4AF6A] transition-colors">
              Menu
            </a>
            <a href="#experience" className="hover:text-[#D4AF6A] transition-colors">
              Experience
            </a>
            <a href="#reviews" className="hover:text-[#D4AF6A] transition-colors">
              Reviews
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
