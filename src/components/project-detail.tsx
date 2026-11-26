import Link from 'next/link'
import {
  AlertTriangleIcon,
  ArrowLeftIcon,
  ExternalLinkIcon,
  GitBranchIcon,
  GlobeIcon,
} from 'lucide-react'
import { CampusBadge } from '@/components/status-badge'
import type { ProjectItem } from '@/data/projects'
import { repoLabel, siteUrlLabel } from '@/lib/site'

export function ProjectDetail({ project }: { project: ProjectItem }) {
  const isRepoOnly = Boolean(project.repoUrl && project.repoUrl === project.url)

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeftIcon className="size-3.5" />
          返回
        </Link>
      </div>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {project.name}
          </h1>
          <CampusBadge campusOnly={project.campusOnly} />
        </div>

        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {project.tagline}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
            {project.category}
          </span>
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-muted px-2.5 py-1 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          {isRepoOnly && project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <GitBranchIcon className="size-4" />
              源码
              <ExternalLinkIcon className="size-3.5" />
            </a>
          ) : (
            <>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <GlobeIcon className="size-4" />
                访问
                <ExternalLinkIcon className="size-3.5" />
              </a>

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border bg-card px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <GitBranchIcon className="size-4" />
                  源码
                  <ExternalLinkIcon className="size-3.5" />
                </a>
              )}
            </>
          )}
        </div>
      </section>

      {project.campusOnly && (
        <div
          role="note"
          className="flex items-start gap-3 rounded-2xl border border-wait/35 bg-wait/10 px-4 py-3.5 text-sm"
        >
          <AlertTriangleIcon className="mt-0.5 size-4 shrink-0 text-wait" />
          <div className="min-w-0 space-y-0.5">
            <p className="font-medium text-foreground">仅校内访问</p>
            <p className="break-words text-xs leading-relaxed text-muted-foreground">
              {project.campusNote ?? '需连接广工校园网。'}
            </p>
          </div>
        </div>
      )}

      {project.image && (
        <div className="overflow-hidden rounded-2xl border bg-card">
          <img
            src={project.image}
            alt={project.imageAlt ?? `${project.name} 预览图`}
            className="max-h-[480px] w-full object-cover object-top"
          />
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <section className="min-w-0 space-y-4 rounded-2xl border bg-card p-5 lg:col-span-2">
          <h2 className="text-sm font-semibold tracking-tight">简介</h2>
          <p className="break-words text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          {project.highlights && project.highlights.length > 0 && (
            <div className="space-y-2 border-t pt-4">
              <h3 className="text-xs font-medium text-foreground">特性</h3>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-ok" />
                    <span className="min-w-0 break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <aside className="min-w-0 space-y-4 rounded-2xl border bg-card p-5">
          <h2 className="text-sm font-semibold tracking-tight">信息</h2>
          <dl className="space-y-3 text-xs">
            {!isRepoOnly && (
              <div className="flex items-start justify-between gap-3">
                <dt className="shrink-0 text-muted-foreground">域名</dt>
                <dd className="min-w-0 flex-1 text-right font-mono text-foreground">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block truncate hover:underline"
                  >
                    {siteUrlLabel(project.url)}
                  </a>
                </dd>
              </div>
            )}
            <div className="flex items-start justify-between gap-3">
              <dt className="shrink-0 text-muted-foreground">范围</dt>
              <dd className="text-foreground">
                {project.campusOnly ? '仅校内' : '公网'}
              </dd>
            </div>
            {project.author && (
              <div className="flex items-start justify-between gap-3">
                <dt className="shrink-0 text-muted-foreground">作者</dt>
                <dd className="min-w-0 truncate font-mono text-foreground">
                  {project.author}
                </dd>
              </div>
            )}
            {project.license && (
              <div className="flex items-start justify-between gap-3">
                <dt className="shrink-0 text-muted-foreground">协议</dt>
                <dd className="min-w-0 truncate font-mono text-foreground">
                  {project.license}
                </dd>
              </div>
            )}
            {project.repoUrl && (
              <div className="flex items-start justify-between gap-3">
                <dt className="shrink-0 text-muted-foreground">仓库</dt>
                <dd className="min-w-0 flex-1 text-right font-mono text-foreground">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block truncate hover:underline"
                  >
                    {repoLabel(project.repoUrl)}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </aside>
      </div>
    </div>
  )
}
