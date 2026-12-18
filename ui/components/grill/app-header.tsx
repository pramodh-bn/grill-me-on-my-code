import { DemoBadge } from './demo-badge'

export function AppHeader({ isDemo, onHome }: { isDemo: boolean; onHome: () => void }) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={onHome}
          className="flex items-center gap-2 rounded-sm font-mono text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <span aria-hidden="true" className="rounded-sm bg-foreground px-1.5 py-0.5 text-background">
            {'>_'}
          </span>
          grill-me-on-my-code
        </button>
        {isDemo && <DemoBadge label="Demo mode · no live backend" />}
      </div>
    </header>
  )
}
