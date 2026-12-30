import { useState } from 'react';
import { Star } from 'lucide-react';
import {
  RATING_BREAKDOWN,
  RESTAURANT_INFO,
  REVIEW_FILTER_TAGS,
  type ReviewItem,
} from '../data/restaurant';

interface ReviewsSectionProps {
  reviews: ReviewItem[];
  onWriteReviewClick: () => void;
}

export function ReviewsSection({ reviews, onWriteReviewClick }: ReviewsSectionProps) {
  const [selectedTag, setSelectedTag] = useState('All');

  const visibleReviews =
    selectedTag === 'All'
      ? reviews
      : reviews.filter((r) => r.tags.includes(selectedTag));

  return (
    <section
      id="reviews"
      className="py-24 lg:py-28 border-t border-[#1A2B26] bg-[#0B1512] text-[#F6F2EA]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-[#1D302A]">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF6A] mb-3">
              Guest Impressions
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#F6F2EA] tracking-tight">
              Loved by Nellore Diners
            </h2>

            <div className="mt-8 flex items-baseline gap-4">
              <span className="font-display text-6xl font-medium text-[#F6F2EA] tabular leading-none">
                {RESTAURANT_INFO.rating}
              </span>
              <div>
                <div className="flex items-center gap-1 text-[#D4AF6A]" aria-label="4.8 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="mt-1.5 text-xs text-[#9AA8A2] tabular">
                  Based on {RESTAURANT_INFO.reviewCount + (reviews.length - 3)} verified reviews
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#AEBAB5]">
              Guests highlight authentic Rajasthani and North Indian vegetarian cooking—especially
              the Rajwadi Thali, Dal Bati Churma, Methi Chaman, and Chole Bhatura—paired with
              affordable pricing, spotless hygiene, and attentive family-friendly hospitality.
            </p>

            <button
              type="button"
              onClick={onWriteReviewClick}
              className="mt-7 px-5 py-2.5 text-xs font-semibold tracking-[0.05em] rounded-[2px] text-[#E5C88D] border border-[#2C443C] hover:border-[#D4AF6A] hover:bg-[#D4AF6A] hover:text-[#0B1512] transition-colors cursor-pointer"
            >
              Write a Review
            </button>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-end gap-8">
            <div className="space-y-3 max-w-lg w-full lg:ml-auto">
              {RATING_BREAKDOWN.map((row) => (
                <div key={row.stars} className="flex items-center gap-4">
                  <span className="text-xs text-[#B2BEB9] tabular w-10 shrink-0">
                    {row.stars} stars
                  </span>
                  <div className="flex-1 h-2 bg-[#162722] overflow-hidden rounded-[1px]">
                    <div
                      className="h-full bg-[#D4AF6A]"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <span className="text-xs text-[#9AA8A2] tabular w-10 text-right shrink-0">
                    {row.pct}%
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 lg:justify-end">
              {REVIEW_FILTER_TAGS.map((tag) => {
                const active = selectedTag === tag.label;
                return (
                  <button
                    key={tag.label}
                    type="button"
                    onClick={() => setSelectedTag(tag.label)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular ${
                      active
                        ? 'bg-[#D4AF6A] text-[#0B1512]'
                        : 'bg-[#101E1A] border border-[#1D302A] text-[#C2CCC8] hover:border-[#D4AF6A] hover:text-[#F6F2EA]'
                    }`}
                  >
                    {tag.label} ({tag.count})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {visibleReviews.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#9AA8A2]">
            No featured reviews match this topic yet. Select &ldquo;All&rdquo; to read guest stories.
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between p-7 bg-[#101E1A] border border-[#1D302A] rounded-[2px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="flex items-center gap-1 text-[#D4AF6A]"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-[#8D9D97]">{review.timeAgo}</span>
                  </div>

                  <blockquote className="mt-5 text-sm leading-relaxed text-[#E7E1D7]">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>

                  {review.ownerReply && (
                    <div className="mt-5 pt-4 border-t border-[#1A2B26]">
                      <p className="text-xs font-semibold text-[#D4AF6A]">
                        Response from the owner · {review.ownerReply.timeAgo}
                      </p>
                      <p className="mt-1 text-xs text-[#A4B2AC]">{review.ownerReply.text}</p>
                    </div>
                  )}
                </div>

                <footer className="mt-6 pt-4 border-t border-[#1A2B26]">
                  <p className="text-sm font-semibold text-[#F6F2EA]">{review.author}</p>
                  <p className="mt-0.5 text-xs text-[#92A19B]">{review.meta}</p>
                </footer>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
