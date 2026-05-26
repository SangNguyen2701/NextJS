export function ResultsChartSkeleton() {
  return (
    <section className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
      <div className="animate-pulse space-y-6">
        <div className="space-y-3">
          <div className="h-7 w-64 rounded-full bg-neutral-200" />
          <div className="h-4 w-full max-w-2xl rounded-full bg-neutral-200" />
          <div className="h-4 w-full max-w-xl rounded-full bg-neutral-200" />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="rounded-2xl bg-neutral-100 p-5">
              <div className="h-4 w-20 rounded-full bg-neutral-200" />
              <div className="mt-3 h-8 w-24 rounded-full bg-neutral-300" />
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-neutral-100 p-6">
          <div className="h-4 w-40 rounded-full bg-neutral-200" />
          <div className="mt-3 h-5 w-full max-w-2xl rounded-full bg-neutral-300" />
          <div className="mt-2 h-5 w-full max-w-xl rounded-full bg-neutral-300" />
        </div>
      </div>
    </section>
  );
}
