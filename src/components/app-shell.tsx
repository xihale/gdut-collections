'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ExternalLinkIcon, GitPullRequestIcon } from 'lucide-react'
import { Logo } from '@/components/logo'
import { ReachabilityProvider } from '@/components/reachability-provider'
import { PROJECTS } from '@/data/projects'
import { SITE } from '@/lib/site'
import { cn } from '@/lib/utils'

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isHome = pathname === '/' || pathname === ''

  return (
    <ReachabilityProvider>
      <div className="flex min-h-dvh flex-col">
        <header className="sticky top-0 z-20 border-b bg-background/80 backdrop-blur-md">
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-5">
              <Link href="/" className="flex shrink-0 items-center gap-2.5">
                <Logo className="size-7 shrink-0" />
                <span className="whitespace-nowrap text-sm font-semibold tracking-tight">
                  {SITE.title}
                </span>
              </Link>
              <nav aria-label="主导航" className="flex shrink-0 items-center gap-1 text-xs">
                <Link
                  href="/"
                  className={cn(
                    'shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 transition-colors sm:px-3',
                    isHome
                      ? 'bg-muted font-medium text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  收录总览
                </Link>
              </nav>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="hidden items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground sm:inline-flex">
                已收录
                <strong className="font-mono text-foreground tabular-nums">
                  {PROJECTS.length}
                </strong>
                项
              </span>
              <a
                href={SITE.prUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border bg-card px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted sm:px-3"
              >
                <GitPullRequestIcon className="size-3.5 text-ok" />
                <span>PR 投稿</span>
              </a>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-3.5 py-5 sm:px-6 sm:py-10">
          {children}
        </main>

        <footer className="border-t bg-background/60">
          <div className="mx-auto flex max-w-5xl flex-col gap-3 px-3.5 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p>{SITE.footerNote}</p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={SITE.prUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-ok"
              >
                通过 PR 投稿 →
              </a>
              <a
                href={SITE.contributingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
              >
                投稿指南
                <ExternalLinkIcon className="size-3" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </ReachabilityProvider>
  )
}
