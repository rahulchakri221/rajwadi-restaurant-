import { useEffect, useState } from 'react';
import { Phone, ArrowDownRight } from 'lucide-react';
import {
  HERO_SLIDES,
  INITIAL_REVIEWS,
  LIGHTING_MOODS,
  RESTAURANT_INFO,
  type LightingMood,
  type ReviewItem,
} from './data/restaurant';
import { HeroCinemaCanvas } from './components/HeroCinemaCanvas';
import { Navbar } from './components/Navbar';
import { MenuSection, type OrderableItem } from './components/MenuSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import {
  OrderBagDrawer,
  ReservationModal,
  ShareModal,
  WriteReviewModal,
  type BagLineItem,
} from './components/ModalsAndDrawers';

export default function App() {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [lightingMood, setLightingMood] = useState<LightingMood>('candlelight');
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);

  const [bagItems, setBagItems] = useState<BagLineItem[]>([]);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const [reserveOpen, setReserveOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  const activeSlide = HERO_SLIDES[activeSlideIdx];
  const orderCount = bagItems.reduce((acc, item) => acc + item.qty, 0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setReserveOpen(false);
        setBagOpen(false);
        setShareOpen(false);
        setReviewModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleAddToOrder = (item: OrderableItem) => {
    setBagItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === item.id ? null : curr));
    }, 1100);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    );
  };

  const handleRemoveItem = (id: string) => {
    setBagItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddReview = (newReview: ReviewItem) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#0B1512] text-[#F6F2EA]">
      <Navbar onReserveClick={() => setReserveOpen(true)} />

      <main className="bg-[#0B1512]">
        {/* Seamless Full-Bleed Cinematic Hero Stage */}
        <section
          id="overview"
          className="relative min-h-[680px] h-screen max-h-[960px] w-full overflow-hidden flex flex-col justify-between bg-[#0B1512] text-[#F6F2EA]"
        >
          <img
            src={activeSlide.image}
            alt={activeSlide.alt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-70 pointer-events-none select-none"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B1512]/92 via-[#0B1512]/45 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <HeroCinemaCanvas
            activeSlideIndex={activeSlideIdx}
            lightingMood={lightingMood}
          />

          <div className="h-16 shrink-0" />

          <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 py-10 flex-1 flex items-center">
            <div className="max-w-xl">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#D6DDD9] tabular">
                <span className="text-[#E5C88D]">
                  {RESTAURANT_INFO.rating} ★ ({RESTAURANT_INFO.reviewCount})
                </span>
                <span aria-hidden="true" className="text-[#697C75]">·</span>
                <span>{RESTAURANT_INFO.priceRange}</span>
                <span aria-hidden="true" className="text-[#697C75]">·</span>
                <span>Pure Veg &amp; Jain</span>
                <span aria-hidden="true" className="text-[#697C75]">·</span>
                <span>Open until 10:30 PM</span>
              </div>

              <h1 className="mt-5 font-display text-[clamp(3.1rem,6vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.01em] text-[#F6F2EA] text-balance">
                Rajwadi Restaurant
              </h1>

              <p className="mt-3 font-telugu text-lg text-[#E5C88D]">
                {RESTAURANT_INFO.teluguName}
                <span className="mx-2.5 text-[#697C75] font-sans">·</span>
                <span className="font-sans text-sm text-[#C2CCC8]">AC Centre, Nellore</span>
              </p>

              <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#D8DFDC] max-w-md">
                {activeSlide.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-[0.08em] rounded-[2px] text-[#0B1512] bg-[#D4AF6A] hover:bg-[#E5C88D] transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Menu
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <a
                  href={`tel:${RESTAURANT_INFO.phoneTel}`}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-xs font-medium rounded-[2px] text-[#F6F2EA] border border-[#314A42] bg-[#0B1512]/70 hover:border-[#D4AF6A] transition-colors whitespace-nowrap shrink-0 tabular"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF6A]" />
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-10 w-full border-t border-[#1D302A] bg-[#0B1512]/88">
            <div className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div
                className="flex items-center gap-6 overflow-x-auto pb-1 lg:pb-0"
                role="tablist"
                aria-label="Featured culinary showcase"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const active = idx === activeSlideIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveSlideIdx(idx)}
                      className={`group flex items-baseline gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer pb-1 border-b transition-colors ${
                        active
                          ? 'border-[#D4AF6A] text-[#F6F2EA]'
                          : 'border-transparent text-[#8F9F99] hover:text-[#DFDBD3]'
                      }`}
                    >
                      <span className="text-[11px] tabular text-[#D4AF6A]">{slide.index}</span>
                      <span className="text-xs sm:text-sm font-medium">{slide.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] text-[#9AA8A2] mr-1 whitespace-nowrap">
                  Lighting
                </span>
                <div className="inline-flex items-center gap-1 p-0.5 bg-[#101E1A] border border-[#1E332D] rounded-[2px]">
                  {LIGHTING_MOODS.map((mood) => {
                    const active = lightingMood === mood.id;
                    return (
                      <button
                        key={mood.id}
                        type="button"
                        onClick={() => setLightingMood(mood.id)}
                        className={`px-2.5 py-1 text-[11px] font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#D4AF6A] text-[#0B1512]'
                            : 'text-[#AEBAB5] hover:text-[#F6F2EA]'
                        }`}
                      >
                        {mood.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Seamless 4-column hospitality & heritage strip */}
        <section className="bg-[#0B1512] text-[#F6F2EA]">
          <div className="max-w-[1200px] mx-auto px-6 py-11 grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:pr-6 lg:border-r lg:border-[#1D302A]">
              <p className="text-xs text-[#D4AF6A]">Service Options</p>
              <p className="mt-1.5 text-sm font-medium text-[#F6F2EA]">
                Dine-in · Drive-through · Delivery
              </p>
            </div>
            <div className="lg:pr-6 lg:border-r lg:border-[#1D302A]">
              <p className="text-xs text-[#D4AF6A]">Culinary Focus</p>
              <p className="mt-1.5 text-sm font-medium text-[#F6F2EA]">
                Pure Veg · Authentic Jain Options
              </p>
            </div>
            <div className="lg:pr-6 lg:border-r lg:border-[#1D302A]">
              <p className="text-xs text-[#D4AF6A]">Hospitality</p>
              <p className="mt-1.5 text-sm font-medium text-[#F6F2EA]">
                Women-Owned · LGBTQ+ Friendly
              </p>
            </div>
            <div>
              <p className="text-xs text-[#D4AF6A]">Typical Spend</p>
              <p className="mt-1.5 text-sm font-medium text-[#F6F2EA] tabular">
                {RESTAURANT_INFO.priceRange} per person
                <span className="text-[#9AA8A2] font-normal">
                  {' '}· {RESTAURANT_INFO.priceReportedBy} reports
                </span>
              </p>
            </div>
          </div>
        </section>

        <MenuSection
          onAddToOrder={handleAddToOrder}
          recentlyAddedId={recentlyAddedId}
          orderCount={orderCount}
          onOpenBag={() => setBagOpen(true)}
        />

        <ExperienceSection />

        <ReviewsSection
          reviews={reviews}
          onWriteReviewClick={() => setReviewModalOpen(true)}
        />
      </main>

      <ContactSection
        onReserveClick={() => setReserveOpen(true)}
        onShareClick={() => setShareOpen(true)}
      />

      <ReservationModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
      <OrderBagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClear={() => setBagItems([])}
      />
      <ShareModal open={shareOpen} onClose={() => setShareOpen(false)} />
      <WriteReviewModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        onAddReview={handleAddReview}
      />
    </div>
  );
}
