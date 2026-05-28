export default function CardSkeleton() {
  return (
    <div className="card p-5 space-y-1">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="skeleton w-14 h-14 rounded-xl shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-2/3" />
          <div className="skeleton h-3 w-1/3" />
        </div>
        <div className="skeleton h-5 w-24 rounded-full" />
      </div>
      {/* Info grid */}
      <div className="grid grid-cols-2 gap-5">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex gap-15 items-center">
            <div className="skeleton w-4 h-4 rounded" />
            <div className="skeleton h-3 flex-1" />
          </div>
        ))}
      </div>
      <div className="border-t border-gray-100" />
      {/* Footer */}
      <div className="flex justify-between">
        <div className="flex gap-2">
          <div className="skeleton h-5 w-20 rounded-full" />
          <div className="skeleton h-5 w-14 rounded-full" />
        </div>
        <div className="skeleton h-4 w-24" />
      </div>
    </div>
  );
}
