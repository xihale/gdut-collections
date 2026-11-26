'use client'

import Link from 'next/link'
import {
  ActivityIcon,
  AlertTriangleIcon,
  ArrowLeftIcon,
  ExternalLinkIcon,
  GitBranchIcon,
  GlobeIcon,
  Loader2Icon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useReachability } from '@/components/reachability-provider'
import { CampusBadge, StatusBadge } from '@/components/status-badge'
import type { ProjectItem } from '@/data/projects'
import { repoLabel, siteUrlLabel } from '@/lib/site'

export function ProjectDetail({ project }: { project: ProjectItem }) {
  const { results, probeOne } = useReachability()
  const result = results[project.slug]
  const isProbing = result?.status === 'probing'

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeftIcon className="size-3.5" />
          返回收录列表
        </Link>
      </div>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {project.name}
          </h1>
          <CampusBadge campusOnly={project.campusOnly} />
          <StatusBadge result={result} />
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
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <GlobeIcon className="size-4" />
            访问站点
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
              开源仓库
              <ExternalLinkIcon className="size-3.5" />
            </a>
          )}

          <Button
            type="button"
            size="lg"
            variant="outline"
            disabled={isProbing}
            onClick={() => probeOne(project)}
          >
            {isProbing ? (
              <Loader2Icon className="animate-spin" />
            ) : (
              <ActivityIcon />
            )}
            {isProbing ? '检测中...' : '检测可达性'}
          </Button>
        </div>
      </section>

      {project.campusOnly && (
        <div
          role="note"
          className="flex items-start gap-3 rounded-2xl border border-wait/35 bg-wait/10 px-4 py-3.5 text-sm"
        >
          <AlertTriangleIcon className="mt-0.5 size-4 shrink-0 text-wait" />
          <div className="space-y-0.5">
            <p className="font-medium text-foreground">仅限广工校园网内访问</p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {project.campusNote ??
                '该站点部署于校内网络环境，请在连接广东工业大学校园网（或校内 VPN）后访问与探测。'}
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

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="space-y-4 rounded-2xl border bg-card p-5 lg:col-span-2">
          <h2 className="text-sm font-semibold tracking-tight">项目简介</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          {project.highlights && project.highlights.length > 0 && (
            <div className="space-y-2 border-t pt-4">
              <h3 className="text-xs font-medium text-foreground">核心特性</h3>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-ok" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <aside className="space-y-4 rounded-2xl border bg-card p-5">
          <h2 className="text-sm font-semibold tracking-tight">收录信息</h2>
          <dl className="space-y-3 text-xs">
            <div className="flex items-start justify-between gap-3">
              <dt className="shrink-0 text-muted-foreground">访问域名</dt>
              <dd className="min-w-0 truncate font-mono text-foreground">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  {siteUrlLabel(project.url)}
                </a>
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="shrink-0 text-muted-foreground">访问范围</dt>
              <dd className="text-foreground">
                {project.campusOnly ? '仅广工校园网' : '公网可访问'}
              </dd>
            </div>
            {project.author && (
              <div className="flex items-start justify-between gap-3">
                <dt className="shrink-0 text-muted-foreground">作者 / 维护</dt>
                <dd className="font-mono text-foreground">{project.author}</dd>
              </div>
            )}
            {project.license && (
              <div className="flex items-start justify-between gap-3">
                <dt className="shrink-0 text-muted-foreground">开源协议</dt>
                <dd className="font-mono text-foreground">{project.license}</dd>
              </div>
            )}
            {project.repoUrl && (
              <div className="flex items-start justify-between gap-3">
                <dt className="shrink-0 text-muted-foreground">代码仓库</dt>
                <dd className="min-w-0 truncate font-mono text-foreground">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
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
