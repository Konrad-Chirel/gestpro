export default function RootLoading() {
  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col">
      <div className="h-16 sm:h-20 border-b border-border-base bg-surface/60 px-4 sm:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-surface-container animate-pulse" />
          <div className="h-4 w-28 rounded-md bg-surface-container animate-pulse" />
        </div>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-surface-container animate-pulse" />
          <div className="h-9 w-36 rounded-lg bg-surface-container animate-pulse" />
        </div>
      </div>

      <div className="max-w-6xl w-full mx-auto px-4 sm:px-8 py-14 flex flex-col items-center gap-6">
        <div className="h-6 w-64 rounded-full bg-surface-container animate-pulse" />
        <div className="h-12 w-full max-w-2xl rounded-xl bg-surface-container animate-pulse" />
        <div className="h-5 w-full max-w-xl rounded-lg bg-surface-container-low animate-pulse" />
        <div className="w-full h-[360px] mt-6 rounded-2xl border border-border-base bg-surface animate-pulse" />
      </div>
    </div>
  );
}
