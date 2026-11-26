'use client'

import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import type { ProjectItem } from '@/data/projects'
import { probeUrl, type ProbeResult } from '@/lib/probe'

interface ReachabilityContextValue {
  results: Record<string, ProbeResult>
  isProbingAll: boolean
  probeOne: (project: ProjectItem) => Promise<void>
  probeAll: (projects: ProjectItem[], concurrency?: number) => Promise<void>
}

const ReachabilityContext = createContext<ReachabilityContextValue | null>(null)

export function ReachabilityProvider({ children }: { children: React.ReactNode }) {
  const [results, setResults] = useState<Record<string, ProbeResult>>({})
  const [isProbingAll, setIsProbingAll] = useState(false)
  const probingAllRef = useRef(false)

  const probeOne = useCallback(async (project: ProjectItem) => {
    const target = project.probeUrl ?? project.url
    setResults((prev) => ({
      ...prev,
      [project.slug]: { ...prev[project.slug], status: 'probing' },
    }))
    const res = await probeUrl(target)
    setResults((prev) => ({
      ...prev,
      [project.slug]: res,
    }))
  }, [])

  const probeAll = useCallback(async (projects: ProjectItem[], concurrency = 4) => {
    if (probingAllRef.current || projects.length === 0) return
    probingAllRef.current = true
    setIsProbingAll(true)

    setResults((prev) => {
      const next = { ...prev }
      for (const p of projects) {
        next[p.slug] = { ...next[p.slug], status: 'probing' }
      }
      return next
    })

    let index = 0
    const workerCount = Math.min(Math.max(1, concurrency), projects.length)

    async function worker() {
      while (index < projects.length) {
        const current = projects[index++]
        if (!current) break
        const target = current.probeUrl ?? current.url
        const res = await probeUrl(target)
        setResults((prev) => ({
          ...prev,
          [current.slug]: res,
        }))
      }
    }

    try {
      await Promise.all(Array.from({ length: workerCount }, () => worker()))
    } finally {
      probingAllRef.current = false
      setIsProbingAll(false)
    }
  }, [])

  const value = useMemo(
    () => ({ results, isProbingAll, probeOne, probeAll }),
    [results, isProbingAll, probeOne, probeAll],
  )

  return (
    <ReachabilityContext.Provider value={value}>
      {children}
    </ReachabilityContext.Provider>
  )
}

export function useReachability() {
  const ctx = useContext(ReachabilityContext)
  if (!ctx) {
    throw new Error('useReachability must be used within ReachabilityProvider')
  }
  return ctx
}
