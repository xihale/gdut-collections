import {
  CheckCircle2Icon,
  CircleDashedIcon,
  ClockIcon,
  Loader2Icon,
  WifiOffIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ProbeResult, ProbeStatus } from '@/lib/probe'

const PROBE_META: Record<
  ProbeStatus,
  {
    label: string
    dotBg: string
    text: string
    soft: string
    pulse?: boolean
    icon: typeof CircleDashedIcon
  }
> = {
  idle: {
    label: '未检测',
    dotBg: 'bg-gone',
    text: 'text-muted-foreground',
    soft: 'bg-muted',
    icon: CircleDashedIcon,
  },
  probing: {
    label: '检测中',
    dotBg: 'bg-run',
    text: 'text-run',
    soft: 'bg-run/12',
    pulse: true,
    icon: Loader2Icon,
  },
  reachable: {
    label: '当前可达',
    dotBg: 'bg-ok',
    text: 'text-ok',
    soft: 'bg-ok/12',
    icon: CheckCircle2Icon,
  },
  unreachable: {
    label: '不可达',
    dotBg: 'bg-bad',
    text: 'text-bad',
    soft: 'bg-bad/12',
    icon: WifiOffIcon,
  },
  timeout: {
    label: '超时',
    dotBg: 'bg-bad',
    text: 'text-bad',
    soft: 'bg-bad/12',
    icon: ClockIcon,
  },
}

export function getProbeMeta(status: ProbeStatus) {
  return PROBE_META[status]
}

export function StatusDot({
  status,
  className,
}: {
  status: ProbeStatus
  className?: string
}) {
  const meta = PROBE_META[status]
  if (status === 'idle') {
    return (
      <span
        aria-hidden
        className={cn(
          'inline-block size-2.5 shrink-0 rounded-full border-2 border-dashed border-muted-foreground/45',
          className,
        )}
      />
    )
  }

  return (
    <span
      aria-hidden
      className={cn(
        'inline-block size-2.5 shrink-0 rounded-full',
        meta.dotBg,
        meta.text,
        meta.pulse && 'status-pulse',
        className,
      )}
    />
  )
}

export function StatusBadge({
  result,
  className,
}: {
  result?: ProbeResult
  className?: string
}) {
  const status: ProbeStatus = result?.status ?? 'idle'
  const meta = PROBE_META[status]
  const Icon = meta.icon

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
        meta.soft,
        meta.text,
        className,
      )}
    >
      <Icon
        className={cn('size-3.5', status === 'probing' && 'animate-spin')}
        strokeWidth={2.2}
      />
      <span>{meta.label}</span>
      {status === 'reachable' && result?.latencyMs !== undefined && (
        <span className="font-mono tabular-nums opacity-85">
          {result.latencyMs}ms
        </span>
      )}
    </span>
  )
}

export function CampusBadge({
  campusOnly,
  className,
}: {
  campusOnly: boolean
  className?: string
}) {
  if (!campusOnly) {
    return (
      <span
        className={cn(
          'inline-flex shrink-0 items-center rounded-full bg-ok/12 px-2 py-0.5 text-[11px] font-medium text-ok',
          className,
        )}
      >
        公网访问
      </span>
    )
  }

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center rounded-full bg-wait/15 px-2 py-0.5 text-[11px] font-medium text-wait',
        className,
      )}
    >
      仅校内
    </span>
  )
}
