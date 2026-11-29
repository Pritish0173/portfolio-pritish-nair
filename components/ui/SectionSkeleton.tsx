export function SectionSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-24" aria-hidden>
      <div className="skeleton h-3 w-28 rounded-full" />
      <div className="skeleton mt-5 h-10 w-3/4 max-w-lg rounded-xl" />
      <div className="skeleton mt-4 h-4 w-full max-w-xl rounded-full" />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="skeleton h-52 rounded-3xl" />
        ))}
      </div>
    </div>
  );
}
