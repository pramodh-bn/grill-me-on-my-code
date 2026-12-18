import { Check, Loader2 } from 'lucide-react'
import type { GenerationStep } from '@/lib/interview/types'
import { cn } from '@/lib/utils'

export type StepState = 'pending' | 'active' | 'done' | 'failed'

const STEPS: { id: GenerationStep; label: string; detail: string }[] = [
  { id: 'fetch', label: 'Fetch', detail: 'Resolve the default branch and pin a commit' },
  { id: 'scan', label: 'Scan', detail: 'Read supported source files for literal facts' },
  { id: 'select', label: 'Select', detail: 'Pick five facts and word the questions' },
  { id: 'verify', label: 'Verify', detail: 'Recheck every fact against its source line' },
]

export function GenerationProgress({ states, elapsed }: { states: Record<GenerationStep, StepState>; elapsed: number }) {
  const active = STEPS.find((step) => states[step.id] === 'active')
  return (
    <section aria-labelledby="progress-heading" className="rounded-md border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <h2 id="progress-heading" className="text-sm font-medium">
          Preparing interview
        </h2>
        <span className="font-mono text-xs tabular-nums text-muted-foreground">{elapsed.toFixed(1)}s</span>
      </div>
      <p className="sr-only" aria-live="polite">
        {active ? `${active.label}: ${active.detail}` : ''}
      </p>
      <ol className="flex flex-col">
        {STEPS.map((step) => {
          const state = states[step.id]
          return (
            <li
              key={step.id}
              className={cn(
                'flex items-start gap-3 border-b border-border px-4 py-3 last:border-b-0',
                state === 'pending' && 'text-muted-foreground',
              )}
            >
              <span className="mt-0.5 flex size-4 items-center justify-center" aria-hidden="true">
                {state === 'done' && <Check className="size-4 text-primary" />}
                {state === 'active' && <Loader2 className="size-4 animate-spin text-primary" />}
                {state === 'failed' && <span className="size-2 rounded-full bg-destructive" />}
                {state === 'pending' && <span className="size-1.5 rounded-full bg-border" />}
              </span>
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="font-mono text-xs uppercase tracking-wide">{step.label}</span>
                <span className="text-sm leading-relaxed">{step.detail}</span>
              </span>
              <span className="sr-only">{state}</span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export function initialStepStates(): Record<GenerationStep, StepState> {
  return { fetch: 'pending', scan: 'pending', select: 'pending', verify: 'pending' }
}
