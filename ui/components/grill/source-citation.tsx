import { ArrowUpRight } from 'lucide-react'
import type { Citation } from '@/lib/interview/types'
import { cn } from '@/lib/utils'

interface SourceCitationProps {
  path: string
  line: number
  citation: Citation
  commit: string
  isDemo: boolean
  /** When provided, the verified fact is shown on the line. Otherwise the line is redacted. */
  revealedFact?: string
  className?: string
}

export function SourceCitation({ path, line, citation, commit, isDemo, revealedFact, className }: SourceCitationProps) {
  return (
    <figure className={cn('overflow-hidden rounded-md border border-border bg-card font-mono text-[13px]', className)}>
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-border bg-muted px-3 py-2 text-xs text-muted-foreground">
        <span className="min-w-0 truncate">
          <span className="text-foreground">{path}</span>
          <span aria-hidden="true">{' @ '}</span>
          <span className="sr-only">at commit</span>
          <span title={commit}>{commit.slice(0, 7)}</span>
        </span>
        <a
          href={citation.url}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1 rounded-sm text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          title={isDemo ? 'Demonstration link — this file and commit are fixtures and may not exist.' : undefined}
        >
          {isDemo ? 'View source (demo link)' : 'View source'}
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </figcaption>
      <div className="flex items-stretch">
        <span
          className="select-none border-r border-border bg-muted/60 px-3 py-2.5 text-right text-gutter tabular-nums"
          aria-label={`Line ${line}`}
        >
          {line}
        </span>
        <span className={cn('flex min-w-0 flex-1 items-center px-3 py-2.5', revealedFact && 'bg-highlight/70')}>
          {revealedFact ? (
            <code className="truncate text-foreground">{revealedFact}</code>
          ) : (
            <span className="flex w-full items-center gap-2">
              <span aria-hidden="true" className="h-2.5 w-2/5 rounded-[2px] bg-foreground/12" />
              <span aria-hidden="true" className="h-2.5 w-1/5 rounded-[2px] bg-foreground/12" />
              <span className="sr-only">Source line hidden until grading</span>
            </span>
          )}
        </span>
      </div>
    </figure>
  )
}
