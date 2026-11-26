'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  ActivityIcon,
  ExternalLinkIcon,
  GitBranchIcon,
  GlobeIcon,
  InboxIcon,
  Loader2Icon,
  SearchIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ReachabilityBar } from '@/components/reachability-bar'
import { useReachability } from '@/components/reachability-provider'
import { CampusBadge, StatusDot, getProbeMeta } from '@/components/status-badge'
import { PROJECTS, type ProjectItem } from '@/data/projects'
import { repoLabel, siteUrlLabel } from '@/lib/site'
import { cn } from '@/lib/utils'

type ScopeFilter = 'all' | 'public' | 'campus'

const SCOPE_OPTIONS: { value: ScopeFilter; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'public', label: '公网访问' },
  { value: 'campus', label: '仅校内' },
]

function ProjectCard({ project }: { project: ProjectItem }) {
  const { results, probeOne } = useReachability()
  const res = results[project.slug]
  const status = res?.status ?? 'idle'
  const meta = getProbeMeta(status)
  const isProbing = status === 'probing'

  return (
    <article
      className={cn(
        'group surface relative flex flex-col gap-3.5 rounded-2xl border bg-card p-4 sm:p-5',
        (status === 'unreachable' || status === 'timeout') && 'border-bad/40',
      )}
    >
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

      <div className="flex items-start justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <StatusDot status={status} className="size-2.5" />
          <h3 className="truncate text-base font-semibold tracking-tight">
            {project.name}
          </h3>
        </div>
        {project.campusOnly ? (
          <CampusBadge campusOnly />
        ) : (
          <span className="shrink-0 rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
            {project.category}
          </span>
        )}
      </div>

      <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
        {project.tagline}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {project.campusOnly && (
          <span className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
            {project.category}
          </span>
        )}
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className="relative z-10 flex min-w-0 items-center gap-1.5 transition-colors hover:text-foreground"
        >
          <GlobeIcon className="size-3.5 shrink-0" />
          <span className="truncate font-mono">{siteUrlLabel(project.url)}</span>
        </a>
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="relative z-10 flex min-w-0 items-center gap-1 font-mono transition-colors hover:text-foreground"
          >
            <GitBranchIcon className="size-3 shrink-0" />
            <span className="truncate">{repoLabel(project.repoUrl)}</span>
            <ExternalLinkIcon className="size-3 shrink-0" />
          </a>
        )}
      </div>

      <div className="mt-auto flex items-center justify-between gap-2 border-t pt-3 text-xs">
        <span className={cn('font-medium', meta.text)}>
          {meta.label}
          {status === 'reachable' && res?.latencyMs !== undefined && (
            <span className="ml-1.5 font-mono font-normal tabular-nums text-muted-foreground">
              {res.latencyMs}ms
            </span>
          )}
        </span>
        <Button
          type="button"
          size="xs"
          variant="outline"
          disabled={isProbing}
          onClick={() => probeOne(project)}
          className="relative z-10"
        >
          {isProbing ? (
            <Loader2Icon className="animate-spin" />
          ) : (
            <ActivityIcon />
          )}
          {isProbing ? '检测中' : '测连通'}
        </Button>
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
          广工实用站点与开源项目收录
        </h1>
        <p className="text-sm text-muted-foreground">
          精选广东工业大学校园实用工具、学习助手与校内共享服务，点击卡片查看详情或手动检测当前网络连通性。
        </p>
      </section>

      <ReachabilityBar projects={PROJECTS} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="访问范围筛选"
          className="inline-flex w-fit items-center gap-1 rounded-full border bg-card p-1"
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

        <div className="relative w-full sm:max-w-xs">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索名称、标签或域名..."
            aria-label="搜索收录项目"
            className="h-9 w-full rounded-full border bg-card pr-3.5 pl-8.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border bg-card px-6 py-14 text-center">
          <InboxIcon className="size-8 text-muted-foreground/60" />
          <p className="text-sm font-medium">没有匹配的项目</p>
          <p className="text-xs text-muted-foreground">
            试试更换搜索关键词或切换访问范围筛选。
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  )
}
