import { useState } from "react";
import Stars from "../Stars/page";

const RatingsTab = ({ listings = [] }) => {
  const [expandedId, setExpandedId] = useState(null);

  const withRatings = listings
    .filter(l => l && l.rating?.length > 0)
    .map(l => ({
      ...l,
      avgStars:
        Math.round(
          (l.rating.reduce((s, r) => s + r.stars, 0) / l.rating.length) * 10
        ) / 10,
      reviewCount: l.rating.length,
    }))
    .sort((a, b) => b.reviewCount - a.reviewCount);

  const overallAvg = withRatings.length
    ? Math.round(
        (withRatings.reduce((s, l) => s + l.avgStars, 0) / withRatings.length) * 10
      ) / 10
    : 0;

  const totalReviews = withRatings.reduce((s, l) => s + l.reviewCount, 0);

  return (
    <div>
      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="bg-char-light border border-flour/10 rounded-ticket p-4">
          <p className="text-[10px] uppercase tracking-widest text-flour-dim mb-1">
            Rated Products
          </p>
          <p className="font-mono text-2xl font-bold text-flour">{withRatings.length}</p>
        </div>
        <div className="bg-char-light border border-flour/10 rounded-ticket p-4">
          <p className="text-[10px] uppercase tracking-widest text-flour-dim mb-1">
            Total Reviews
          </p>
          <p className="font-mono text-2xl font-bold text-tomato">{totalReviews}</p>
        </div>
        <div className="bg-char-light border border-flour/10 rounded-ticket p-4">
          <p className="text-[10px] uppercase tracking-widest text-flour-dim mb-1">
            Overall Avg
          </p>
          <p className="font-mono text-2xl font-bold text-mozzarella">{overallAvg}</p>
        </div>
      </div>

      <div className="bg-char-light border border-flour/10 rounded-ticket overflow-hidden">
        <div className="px-4 py-3 border-b border-flour/10">
          <span className="text-sm font-semibold text-flour">Product Ratings</span>
        </div>

        {withRatings.length === 0 ? (
          <p className="px-4 py-8 text-center text-xs text-flour-dim">
            No ratings yet.
          </p>
        ) : (
          <div className="divide-y divide-flour/10">
            {withRatings.map(l => (
              <div key={l._id}>
                <button
                  onClick={() =>
                    setExpandedId(prev => (prev === l._id ? null : l._id))
                  }
                  className="flex min-h-14 w-full flex-col items-start justify-between gap-2 px-3 py-3 text-left transition-colors hover:bg-flour/[0.02] sm:flex-row sm:items-center sm:px-4"
                >
                  <div className="min-w-0">
                    <p className="break-words text-sm font-medium text-flour">{l.name}</p>
                    <span className="mt-1 inline-block max-w-full break-words rounded-full border border-mozzarella/20 bg-mozzarella/8 px-2 py-0.5 text-xs text-mozzarella">
                      {l.restaurantName}
                    </span>
                  </div>
                  <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:flex-shrink-0 sm:justify-start sm:gap-4">
                    <Stars value={l.avgStars} />
                    <span className="text-xs text-flour-dim">
                      {l.reviewCount} review{l.reviewCount !== 1 ? "s" : ""}
                    </span>
                    <span className="text-flour-dim text-xs">
                      {expandedId === l._id ? "▲" : "▼"}
                    </span>
                  </div>
                </button>

                {expandedId === l._id && (
                  <div className="bg-char-deep/40 px-4 py-3 space-y-3">
                    {l.rating.map((r, i) => (
                      <div
                        key={i}
                        className="border border-flour/10 rounded-ticket p-3"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-semibold text-flour">
                            {r.username}
                          </span>
                          <Stars value={r.stars} />
                        </div>
                        {r.review && (
                          <p className="text-sm leading-relaxed text-flour-dim">
                            {r.review}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RatingsTab;