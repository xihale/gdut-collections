import { cn } from '@/lib/utils'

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
          'inline-flex shrink-0 items-center rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground',
          className,
        )}
      >
        公网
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
