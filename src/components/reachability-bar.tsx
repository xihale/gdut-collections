'use client'

import { ActivityIcon, Loader2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StatusDot, getProbeMeta } from '@/components/status-badge'
import { useReachability } from '@/components/reachability-provider'
import type { ProjectItem } from '@/data/projects'
import type { ProbeStatus } from '@/lib/probe'
import { cn } from '@/lib/utils'

const BAR_COLORS: Record<ProbeStatus, string> = {
  idle: 'bg-muted',
  probing: 'bg-run animate-pulse',
  reachable: 'bg-ok',
  unreachable: 'bg-bad',
  timeout: 'bg-bad',
}

export function ReachabilityBar({ projects }: { projects: ProjectItem[] }) {
  const { results, isProbingAll, probeAll } = useReachability()

  let reachable = 0
  let failed = 0
  let probing = 0
  let idle = 0

  for (const p of projects) {
    const status = results[p.slug]?.status ?? 'idle'
    if (status === 'reachable') reachable++
    else if (status === 'unreachable' || status === 'timeout') failed++
    else if (status === 'probing') probing++
    else idle++
  }

  return (
    <section
      aria-label="当前网络连通性探测"
      className="space-y-4 rounded-2xl border bg-card p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <h2 className="text-sm font-semibold tracking-tight">
            当前网络连通性探测
          </h2>
          <p className="text-xs text-muted-foreground">
            纯浏览器端手动探测（不自动发请求）；含 <code className="font-mono">.fg.</code> 的校内站点需在广工校园网下可达。
          </p>
        </div>
        <Button
          size="sm"
          variant="outline"
          disabled={isProbingAll || projects.length === 0}
          onClick={() => probeAll(projects, 4)}
          className="shrink-0"
        >
          {isProbingAll ? (
            <Loader2Icon className="animate-spin" />
          ) : (
            <ActivityIcon />
          )}
          {isProbingAll ? '检测中...' : '检测全部'}
        </Button>
      </div>

      <div
        className="flex h-2.5 gap-1"
        role="img"
        aria-label="各收录站点连通性状态"
      >
        {projects.map((p) => {
          const res = results[p.slug]
          const status = res?.status ?? 'idle'
          const meta = getProbeMeta(status)
          const latency =
            status === 'reachable' && res?.latencyMs !== undefined
              ? ` · ${res.latencyMs}ms`
              : ''
          return (
            <span
              key={p.slug}
              title={`${p.name} · ${meta.label}${latency}`}
              className={cn('flex-1 rounded-full transition-colors', BAR_COLORS[status])}
            />
          )
        })}
      </div>

      <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs sm:text-sm">
        <li className="flex items-center gap-2">
          <StatusDot status="reachable" className="size-2" />
          <span className="font-mono font-medium tabular-nums">{reachable}</span>
          <span className="text-muted-foreground">当前可达</span>
        </li>
        <li className="flex items-center gap-2">
          <StatusDot status="unreachable" className="size-2" />
          <span className="font-mono font-medium tabular-nums">{failed}</span>
          <span className="text-muted-foreground">不可达 / 超时</span>
        </li>
        {probing > 0 && (
          <li className="flex items-center gap-2">
            <StatusDot status="probing" className="size-2" />
            <span className="font-mono font-medium tabular-nums">{probing}</span>
            <span className="text-muted-foreground">检测中</span>
          </li>
        )}
        <li className="flex items-center gap-2">
          <StatusDot status="idle" className="size-2" />
          <span className="font-mono font-medium tabular-nums">{idle}</span>
          <span className="text-muted-foreground">未检测</span>
        </li>
      </ul>
    </section>
  )
}
