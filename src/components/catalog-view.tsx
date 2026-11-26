'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  ExternalLinkIcon,
  GitBranchIcon,
  GlobeIcon,
  InboxIcon,
  SearchIcon,
} from 'lucide-react'
import { CampusBadge } from '@/components/status-badge'
import { PROJECTS, type ProjectItem } from '@/data/projects'
import { repoLabel, siteUrlLabel } from '@/lib/site'
import { cn } from '@/lib/utils'

type ScopeFilter = 'all' | 'public' | 'campus'

const SCOPE_OPTIONS: { value: ScopeFilter; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'public', label: '公网' },
  { value: 'campus', label: '仅校内' },
]

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group surface relative flex min-w-0 flex-col gap-3.5 rounded-2xl border bg-card p-4 sm:p-5">
      <Link
        href={`/project/${project.slug}/`}
        aria-label={`查看 ${project.name} 详情`}
        className="absolute inset-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      />

      {project.image && (
        <div className="aspect-[16/10] overflow-hidden rounded-xl border bg-muted">
          <img
            src={project.image}
            alt={project.imageAlt ?? `${project.name} 预览图`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className="flex min-w-0 items-start justify-between gap-2.5">
        <h2 className="min-w-0 truncate text-base font-semibold tracking-tight">
          {project.name}
        </h2>
        <CampusBadge campusOnly={project.campusOnly} />
      </div>

      <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
        {project.tagline}
      </p>

      <div className="flex flex-wrap gap-1.5">
        <span className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
          {project.category}
        </span>
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 border-t pt-3 text-xs text-muted-foreground">
        {project.repoUrl && project.repoUrl === project.url ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="relative z-10 flex min-w-0 max-w-full items-center gap-1 font-mono transition-colors hover:text-foreground"
          >
            <GitBranchIcon className="size-3 shrink-0" />
            <span className="truncate">{repoLabel(project.repoUrl)}</span>
            <ExternalLinkIcon className="size-3 shrink-0" />
          </a>
        ) : (
          <>
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 flex min-w-0 max-w-full items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <GlobeIcon className="size-3.5 shrink-0" />
              <span className="truncate font-mono">{siteUrlLabel(project.url)}</span>
            </a>
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="relative z-10 flex min-w-0 max-w-full items-center gap-1 font-mono transition-colors hover:text-foreground"
              >
                <GitBranchIcon className="size-3 shrink-0" />
                <span className="truncate">{repoLabel(project.repoUrl)}</span>
                <ExternalLinkIcon className="size-3 shrink-0" />
              </a>
            )}
          </>
        )}
      </div>
    </article>
  )
}

export function CatalogView() {
  const [scope, setScope] = useState<ScopeFilter>('all')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PROJECTS.filter((p) => {
      if (scope === 'public' && p.campusOnly) return false
      if (scope === 'campus' && !p.campusOnly) return false
      if (!q) return true
      const haystack = [
        p.name,
        p.tagline,
        p.description,
        p.category,
        p.url,
        p.author ?? '',
        ...p.tags,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [scope, query])

  return (
    <div className="space-y-6 sm:space-y-8">
      <section className="space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          广工站点收录
        </h1>
        <p className="text-sm text-muted-foreground">
          面向广工学子的工具与项目，点开看详情。
        </p>
      </section>

      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="访问范围筛选"
          className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-full border bg-card p-1"
        >
          {SCOPE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setScope(opt.value)}
              className={cn(
                'rounded-full px-3 py-1 text-xs font-medium transition-colors',
                scope === opt.value
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="relative w-full min-w-0 sm:max-w-xs">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索..."
            aria-label="搜索收录项目"
            className="h-9 w-full rounded-full border bg-card pr-3.5 pl-8.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border bg-card px-6 py-14 text-center">
          <InboxIcon className="size-8 text-muted-foreground/60" />
          <p className="text-sm font-medium">无匹配项</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  )
}
