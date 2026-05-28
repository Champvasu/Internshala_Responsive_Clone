/**
 * Shimmer skeleton that matches InternshipCard's layout.
 * Render 8 of these while data is loading.
 */
export default function SkeletonCard() {
  return (
    <div className="card space-y-4 cursor-default select-none pointer-events-none">
      {/* Row 1: logo + title area + bookmark */}
      <div className="flex items-start gap-3">
        <div className="skeleton-shimmer w-[52px] h-[52px] rounded-xl shrink-0" />
        <div className="flex-1 space-y-2 pt-1">
          <div className="skeleton-shimmer h-3.5 w-28 rounded" />
          <div className="skeleton-shimmer h-4 w-3/5 rounded" />
          <div className="skeleton-shimmer h-3 w-2/5 rounded" />
        </div>
        <div className="skeleton-shimmer w-6 h-6 rounded mt-1 shrink-0" />
      </div>
      {/* Meta grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="skeleton-shimmer w-3.5 h-3.5 rounded shrink-0" />
            <div className={`skeleton-shimmer h-3 rounded ${i % 2 === 0 ? 'w-28' : 'w-20'}`} />
          </div>
        ))}
      </div>

      {/* Perks row */}
      <div className="flex gap-2">
        <div className="skeleton-shimmer h-5 w-20 rounded-full" />
        <div className="skeleton-shimmer h-5 w-14 rounded-full" />
        <div className="skeleton-shimmer h-5 w-24 rounded-full" />
      </div>

      {/* Divider */}
      <div className="border-t border-[#E0E0E0]" />

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex gap-3">
          <div className="skeleton-shimmer h-3 w-20 rounded" />
          <div className="skeleton-shimmer h-3 w-28 rounded" />
        </div>
        <div className="skeleton-shimmer h-7 w-20 rounded-lg" />
      </div>
    </div>
  );
}
