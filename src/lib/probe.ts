export type ProbeStatus = 'idle' | 'probing' | 'reachable' | 'unreachable' | 'timeout'

export interface ProbeResult {
  status: ProbeStatus
  latencyMs?: number
  checkedAt?: number
}

export const DEFAULT_PROBE_TIMEOUT_MS = 5000

/**
 * 纯前端手动连通性探测：
 * 使用 no-cors 模式发起请求，能收到响应即视为当前网络下目标可达；
 * 超时触发 AbortController 判定为 timeout，网络错误判定为 unreachable。
 */
export async function probeUrl(
  url: string,
  timeoutMs: number = DEFAULT_PROBE_TIMEOUT_MS,
): Promise<ProbeResult> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  const start = performance.now()

  try {
    await fetch(url, {
      mode: 'no-cors',
      cache: 'no-store',
      redirect: 'follow',
      signal: controller.signal,
    })
    return {
      status: 'reachable',
      latencyMs: Math.max(1, Math.round(performance.now() - start)),
      checkedAt: Date.now(),
    }
  } catch (err) {
    const isAbort =
      controller.signal.aborted ||
      (err instanceof DOMException && err.name === 'AbortError')
    return {
      status: isAbort ? 'timeout' : 'unreachable',
      checkedAt: Date.now(),
    }
  } finally {
    clearTimeout(timer)
  }
}
