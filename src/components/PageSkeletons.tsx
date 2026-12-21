export function DashboardShellSkeleton() {
  return (
    <div className="min-h-screen bg-background text-on-surface flex">
      {/* Sidebar skeleton (desktop) */}
      <aside className="hidden md:flex w-72 border-r border-border-base bg-surface flex-col justify-between p-5 shrink-0">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-surface-container animate-pulse" />
            <div className="space-y-1.5">
              <div className="h-4 w-24 rounded bg-surface-container animate-pulse" />
              <div className="h-2.5 w-32 rounded bg-surface-container-low animate-pulse" />
            </div>
          </div>
          <div className="space-y-2 pt-2">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-10 w-full rounded-xl bg-surface-container-low animate-pulse"
              />
            ))}
          </div>
        </div>
        <div className="h-12 w-full rounded-xl bg-surface-container-low animate-pulse" />
      </aside>

      {/* Main area skeleton */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 border-b border-border-base bg-surface/80 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="h-5 w-44 rounded-lg bg-surface-container animate-pulse" />
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-surface-container animate-pulse" />
            <div className="h-9 w-32 rounded-lg bg-surface-container animate-pulse" />
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">
          <div className="space-y-2">
            <div className="h-7 w-52 rounded-lg bg-surface-container animate-pulse" />
            <div className="h-4 w-72 rounded-md bg-surface-container-low animate-pulse" />
          </div>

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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 rounded-2xl border border-border-base bg-surface p-6 space-y-4">
              <div className="h-5 w-48 rounded bg-surface-container animate-pulse" />
              <div className="h-60 w-full rounded-xl bg-surface-container-low animate-pulse" />
            </div>
            <div className="rounded-2xl border border-border-base bg-surface p-6 space-y-4">
              <div className="h-5 w-36 rounded bg-surface-container animate-pulse" />
              {[0, 1, 2, 3].map((row) => (
                <div key={row} className="flex items-center justify-between gap-3 py-2">
                  <div className="w-9 h-9 rounded-full bg-surface-container animate-pulse shrink-0" />
                  <div className="space-y-1.5 flex-1">
                    <div className="h-3.5 w-3/4 rounded bg-surface-container animate-pulse" />
                    <div className="h-3 w-1/2 rounded bg-surface-container-low animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export function DetailPageSkeleton() {
  return (
    <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-surface-container animate-pulse shrink-0" />
          <div className="space-y-2">
            <div className="h-6 w-52 rounded-lg bg-surface-container animate-pulse" />
            <div className="h-3.5 w-36 rounded bg-surface-container-low animate-pulse" />
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="h-10 w-28 rounded-xl bg-surface-container animate-pulse" />
          <div className="h-10 w-36 rounded-xl bg-surface-container animate-pulse" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-border-base bg-surface p-6 space-y-5">
          <div className="h-5 w-44 rounded bg-surface-container animate-pulse" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-16 rounded-xl bg-surface-container-low animate-pulse" />
            ))}
          </div>
          <div className="h-44 w-full rounded-xl bg-surface-container-low animate-pulse" />
        </div>

        <div className="rounded-2xl border border-border-base bg-surface p-6 space-y-4">
          <div className="h-5 w-36 rounded bg-surface-container animate-pulse" />
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-14 rounded-xl bg-surface-container-low animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
}
