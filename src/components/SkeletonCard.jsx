export default function SkeletonCard() {
  return (
    <div className="bg-obsidian-800 rounded-xl overflow-hidden border border-white/5">
      <div className="aspect-[4/3] shimmer-bg" />
      <div className="p-4 space-y-3">
        <div className="h-3 w-16 shimmer-bg rounded" />
        <div className="h-4 w-3/4 shimmer-bg rounded" />
        <div className="h-3 w-1/2 shimmer-bg rounded" />
        <div className="flex justify-between">
          <div className="h-4 w-16 shimmer-bg rounded" />
          <div className="h-4 w-12 shimmer-bg rounded" />
        </div>
      </div>
    </div>
  );
}
