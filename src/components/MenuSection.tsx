import { useState } from 'react';
import { Plus, Check, UtensilsCrossed } from 'lucide-react';
import {
  FEATURED_DISHES,
  LEDGER_MENU_ITEMS,
  type MenuCategory,
} from '../data/restaurant';

export interface OrderableItem {
  id: string;
  name: string;
  price: number;
  jainAvailable: boolean;
}

interface MenuSectionProps {
  onAddToOrder: (item: OrderableItem) => void;
  recentlyAddedId: string | null;
  orderCount: number;
  onOpenBag: () => void;
}

const CATEGORIES: MenuCategory[] = [
  'All Dishes',
  'Royal Thalis',
  'Biryanis & Curries',
  'Breads & Starters',
];

function DishImage({ src, alt, title }: { src: string; alt: string; title: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#12241F] via-[#0E1C18] to-[#0B1512] text-[#A4B2AC] p-6 text-center">
        <UtensilsCrossed className="w-7 h-7 mb-2 text-[#D4AF6A]" />
        <span className="font-display text-lg text-[#F6F2EA]">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      loading="lazy"
      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
    />
  );
}

export function MenuSection({
  onAddToOrder,
  recentlyAddedId,
  orderCount,
  onOpenBag,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All Dishes');

  const filteredFeatured =
    activeCategory === 'All Dishes'
      ? FEATURED_DISHES
      : FEATURED_DISHES.filter((d) => d.category === activeCategory);

  const filteredLedger =
    activeCategory === 'All Dishes'
      ? LEDGER_MENU_ITEMS
      : LEDGER_MENU_ITEMS.filter((d) => d.category === activeCategory);

  return (
    <section id="menu" className="py-24 lg:py-28 bg-[#0B1512] text-[#F6F2EA] border-t border-[#1A2B26]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#1D302A]">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF6A] mb-3">
              Signature Kitchen
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#F6F2EA] tracking-tight text-balance">
              Crafted for Nellore, Rooted in Rajasthan
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#B2BEB9]">
              Pure vegetarian classics prepared fresh to order with balanced spices, pure ghee,
              and dedicated Jain options across our signature curries, thalis, and dum biryanis.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#101E1A] border border-[#1E332D] rounded-[2px]"
              role="tablist"
              aria-label="Filter menu categories"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#D4AF6A] text-[#0B1512]'
                        : 'text-[#B2BEB9] hover:text-[#F6F2EA]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {orderCount > 0 && (
              <button
                type="button"
                onClick={onOpenBag}
                className="px-4 py-2.5 text-xs font-semibold rounded-[2px] text-[#E5C88D] border border-[#D4AF6A] hover:bg-[#D4AF6A] hover:text-[#0B1512] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular"
              >
                Order Bag ({orderCount})
              </button>
            )}
          </div>
        </div>

        {/* Photorealistic 3-column featured dish grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {filteredFeatured.map((dish) => {
            const isAdded = recentlyAddedId === dish.id;
            return (
              <article
                key={dish.id}
                className="group flex flex-col h-full bg-[#101E1A] border border-[#1D302A] rounded-[2px] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2F4A41]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E1916]">
                  <DishImage src={dish.image} alt={dish.alt} title={dish.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101E1A]/60 via-transparent to-transparent pointer-events-none" />
                </div>

                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-center gap-2 text-xs text-[#9AA8A2]">
                    <span className="font-medium text-[#D4AF6A]">{dish.note}</span>
                    {dish.jainAvailable && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Jain option</span>
                      </>
                    )}
                  </div>

                  <div className="mt-2 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-medium text-[#F6F2EA] leading-snug">
                      {dish.name}
                    </h3>
                    <span className="text-[15px] font-semibold text-[#E5C88D] tabular shrink-0">
                      ₹{dish.price}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#AEBAB5] flex-1">
                    {dish.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#1A2B26] flex items-center justify-between gap-4">
                    <span className="text-xs text-[#92A19B]">{dish.category}</span>
                    <button
                      type="button"
                      onClick={() =>
                        onAddToOrder({
                          id: dish.id,
                          name: dish.name,
                          price: dish.price,
                          jainAvailable: dish.jainAvailable,
                        })
                      }
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isAdded
                          ? 'bg-[#D4AF6A] text-[#0B1512]'
                          : 'bg-[#172A24] text-[#F6F2EA] border border-[#243C35] hover:bg-[#D4AF6A] hover:border-[#D4AF6A] hover:text-[#0B1512]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Added
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          Add to Order
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Typographic House Menu Ledger */}
        {filteredLedger.length > 0 && (
          <div className="mt-20 pt-14 border-t border-[#1D302A]">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF6A] mb-2">
                  From the Tandoor &amp; Handi
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#F6F2EA]">
                  House Favorites &amp; Combos
                </h3>
              </div>
              <p className="text-xs text-[#9AA8A2] tabular">
                Average spend ₹200–400 per person · Taxes extra
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-1">
              {filteredLedger.map((item) => {
                const isAdded = recentlyAddedId === item.id;
                return (
                  <div
                    key={item.id}
                    className="py-5 border-b border-[#1A2B26] flex items-start justify-between gap-6"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                        <h4 className="text-base font-medium text-[#F6F2EA]">{item.name}</h4>
                        {item.jainAvailable && (
                          <span className="text-xs text-[#D4AF6A]">· Jain option</span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-[#A4B2AC] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 shrink-0 pt-0.5">
                      <span className="text-sm font-semibold text-[#E5C88D] tabular">
                        ₹{item.price}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onAddToOrder({
                            id: item.id,
                            name: item.name,
                            price: item.price,
                            jainAvailable: item.jainAvailable,
                          })
                        }
                        aria-label={`Add ${item.name} to order`}
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-[2px] border transition-colors cursor-pointer ${
                          isAdded
                            ? 'border-[#D4AF6A] bg-[#D4AF6A] text-[#0B1512]'
                            : 'border-[#274038] text-[#E5DFD3] hover:border-[#D4AF6A] hover:text-[#D4AF6A]'
                        }`}
                      >
                        {isAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
