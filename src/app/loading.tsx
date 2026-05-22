export default function Loading() {
  return (
    <div className="section-shell grid min-h-[60vh] gap-5 py-12">
      <div className="h-12 w-2/3 max-w-2xl animate-pulse rounded-[8px] bg-muted" />
      <div className="h-5 w-1/2 animate-pulse rounded-[8px] bg-muted" />
      <div className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-48 animate-pulse rounded-[8px] bg-muted" />
        ))}
      </div>
    </div>
  );
}
