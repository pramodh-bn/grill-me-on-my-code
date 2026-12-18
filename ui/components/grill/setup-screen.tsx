'use client'

import { type FormEvent, type RefObject, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { validateRepoUrl } from '@/lib/interview/github'
import type { GenerationStep, InterviewApiError, Lens } from '@/lib/interview/types'
import { ErrorPanel } from './error-panel'
import { GenerationProgress, type StepState } from './generation-progress'
import { LensPicker } from './lens-picker'
import { RepoUrlField } from './repo-url-field'

interface SetupScreenProps {
  repoUrl: string
  lens: Lens
  isDemo: boolean
  isGenerating: boolean
  stepStates: Record<GenerationStep, StepState>
  elapsed: number
  error: InterviewApiError | null
  lensRef: RefObject<HTMLFieldSetElement | null>
  onRepoUrlChange: (value: string) => void
  onLensChange: (lens: Lens) => void
  onStart: () => void
}

export function SetupScreen(props: SetupScreenProps) {
  const { repoUrl, lens, isDemo, isGenerating, stepStates, elapsed, error, lensRef } = props
  const [touched, setTouched] = useState(false)
  const validation = validateRepoUrl(repoUrl)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setTouched(true)
    if (validation || isGenerating) {
      if (validation) document.getElementById('repo-url')?.focus()
      return
    }
    props.onStart()
  }

  const showSidePanel = isGenerating || Boolean(error)

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-10 sm:px-6 md:py-16">
      <section className="flex max-w-3xl flex-col gap-4">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Interview prep for your own repo</p>
        <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
          Know what your code <span className="bg-highlight px-1 [box-decoration-break:clone]">actually does.</span>
        </h1>
        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Paste a public repository and answer five questions about the exact defaults, limits, and timeouts hiding in
          it — each one pinned to a real source line.
        </p>
      </section>

      <div className="grid gap-8 lg:grid-cols-5">
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8 lg:col-span-3">
          <RepoUrlField
            value={repoUrl}
            error={validation}
            showError={touched}
            disabled={isGenerating}
            onChange={props.onRepoUrlChange}
            onBlur={() => repoUrl && setTouched(true)}
          />

          <LensPicker ref={lensRef} value={lens} isDemo={isDemo} disabled={isGenerating} onChange={props.onLensChange} />


          <div className="flex flex-wrap items-center gap-4">
            <Button type="submit" size="lg" disabled={isGenerating} className="h-11 px-5 text-base">
              {isGenerating ? (
                <>
                  <Loader2 className="animate-spin" aria-hidden="true" />
                  Preparing…
                </>
              ) : (
                'Start five-question interview'
              )}
            </Button>
            <span className="text-sm text-muted-foreground">No sign-in. Interview sessions stay in server memory for one hour.</span>
          </div>
        </form>

        <aside className="flex flex-col gap-4 lg:col-span-2">
          {isGenerating && <GenerationProgress states={stepStates} elapsed={elapsed} />}
          {!isGenerating && error && <ErrorPanel error={error} onRetry={props.onStart} />}
          {!showSidePanel && <HowItWorks />}
        </aside>
      </div>
    </div>
  )
}

function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="flex flex-col gap-4 rounded-md border border-border bg-card p-5">
      <h2 id="how-heading" className="text-sm font-medium">
        How grading works
      </h2>
      <ul className="flex flex-col gap-3 text-sm leading-relaxed">
        <li>
          <span className="font-medium">Exact facts, not prose.</span>{' '}
          <span className="text-muted-foreground">
            An answer scores when it surfaces the cited fact; equivalent numeric forms count — style and length are ignored.
          </span>
        </li>
        <li>
          <span className="font-medium">Pinned evidence.</span>{' '}
          <span className="text-muted-foreground">
            Each question links to one file and line at a fixed commit, rechecked before scoring.
          </span>
        </li>
        <li>
          <span className="font-medium">Computed, not judged.</span>{' '}
          <span className="text-muted-foreground">
            The score is facts surfaced divided by facts asked, calculated by the server. No model opinion.
          </span>
        </li>
      </ul>
    </section>
  )
}
