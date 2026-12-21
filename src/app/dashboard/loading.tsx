export default function DashboardLoading() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-7 w-52 rounded-lg bg-surface-container animate-pulse" />
          <div className="h-4 w-72 rounded-md bg-surface-container-low animate-pulse" />
        </div>
        <div className="h-10 w-40 rounded-xl bg-surface-container animate-pulse" />
      </div>

      {/* 4 KPI cards skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-border-base bg-surface p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="h-3.5 w-24 rounded bg-surface-container animate-pulse" />
              <div className="w-8 h-8 rounded-lg bg-surface-container animate-pulse" />
            </div>
            <div className="h-8 w-36 rounded-lg bg-surface-container animate-pulse" />
            <div className="h-3 w-28 rounded bg-surface-container-low animate-pulse" />
          </div>
        ))}
      </div>

      {/* Table / chart area skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-border-base bg-surface p-6 space-y-4">
          <div className="h-5 w-48 rounded bg-surface-container animate-pulse" />
          <div className="h-56 w-full rounded-xl bg-surface-container-low animate-pulse" />
        </div>
        <div className="rounded-2xl border border-border-base bg-surface p-6 space-y-4">
          <div className="h-5 w-36 rounded bg-surface-container animate-pulse" />
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="flex items-center justify-between gap-3 py-2">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-9 h-9 rounded-full bg-surface-container animate-pulse shrink-0" />
                <div className="space-y-1.5 flex-1">
                  <div className="h-3.5 w-3/4 rounded bg-surface-container animate-pulse" />
                  <div className="h-3 w-1/2 rounded bg-surface-container-low animate-pulse" />
                </div>
              </div>
              <div className="h-5 w-16 rounded-md bg-surface-container animate-pulse shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
