import { useState } from 'react';
import { CULINARY_IDEAS, POPULAR_TIMES_WED } from '../data/restaurant';

export function ExperienceSection() {
  const defaultIdx = POPULAR_TIMES_WED.findIndex((p) => p.live);
  const [selectedHourIdx, setSelectedHourIdx] = useState(defaultIdx >= 0 ? defaultIdx : 8);
  const selectedSlot = POPULAR_TIMES_WED[selectedHourIdx];

  return (
    <section
      id="experience"
      className="py-24 lg:py-28 border-t border-[#1A2B26] bg-[#0B1512] text-[#F6F2EA]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF6A] mb-3">
              Dining Ideas
            </p>
            <h2 className="font-display text-4xl font-medium text-[#F6F2EA] tracking-tight text-balance">
              Ways to Savor Rajwadi
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#B2BEB9]">
              From quiet solo work dinners craving homely Jain food to celebratory family brass
              thalis and sealed handi biryanis, every table is paced with warmth.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
            {CULINARY_IDEAS.map((idea) => (
              <div
                key={idea.number}
                className="pt-6 border-t border-[#1D302A] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#9AA8A2] tabular">
                    <span className="font-semibold text-[#D4AF6A]">{idea.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{idea.timing}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-medium text-[#F6F2EA]">
                    {idea.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#AEBAB5]">{idea.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Wednesday Popular Times rhythm chart */}
        <div className="mt-20 pt-14 border-t border-[#1D302A] grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF6A] mb-3">
              Plan Your Visit
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#F6F2EA] text-balance">
              Wednesday Dining Rhythm
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#AEBAB5]">
              Select any hour to preview typical dining activity opposite Archana Theatre. Dinner
              peaks around 8 PM for hot Dal Bati Churma and dum biryani service.
            </p>

            <div className="mt-6 pt-5 border-t border-[#1D302A] flex items-baseline justify-between gap-4">
              <div>
                <p className="text-xs text-[#9AA8A2]">Selected Hour</p>
                <p className="mt-1 text-xl font-semibold text-[#F6F2EA] tabular">
                  {selectedSlot.hour}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#9AA8A2]">Expected Pace</p>
                <p className="mt-1 text-sm font-semibold text-[#E5C88D]">{selectedSlot.note}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#101E1A] border border-[#1D302A] rounded-[2px] p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 mb-6 text-xs text-[#9AA8A2]">
              <span>Wednesdays · Live: A little busy</span>
              <span>6 AM – 10 PM</span>
            </div>

            <div
              className="h-44 flex items-end gap-1.5 sm:gap-2.5 pt-4"
              role="group"
              aria-label="Wednesday hourly busyness chart"
            >
              {POPULAR_TIMES_WED.map((slot, idx) => {
                const isSelected = idx === selectedHourIdx;
                return (
                  <button
                    key={slot.hour}
                    type="button"
                    onClick={() => setSelectedHourIdx(idx)}
                    onMouseEnter={() => setSelectedHourIdx(idx)}
                    aria-label={`${slot.hour}: ${slot.note}`}
                    className="flex-1 h-full flex flex-col items-center justify-end gap-2 group cursor-pointer"
                  >
                    <div className="w-full flex-1 flex items-end">
                      <div
                        className={`w-full rounded-t-[2px] transition-colors duration-200 ${
                          isSelected
                            ? 'bg-[#D4AF6A]'
                            : slot.live
                              ? 'bg-[#947C4A]'
                              : 'bg-[#1D312B] group-hover:bg-[#315046]'
                        }`}
                        style={{ height: `${Math.max(slot.busy, 6)}%` }}
                      />
                    </div>
                    <span
                      className={`text-[10px] sm:text-[11px] tabular whitespace-nowrap transition-colors ${
                        isSelected ? 'text-[#E5C88D] font-semibold' : 'text-[#899892]'
                      }`}
                    >
                      {slot.hour.replace(' AM', 'a').replace(' PM', 'p')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
