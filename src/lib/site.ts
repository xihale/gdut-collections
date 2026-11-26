export const SITE = {
  title: 'GDUT Collections',
  subtitle: '广工实用站点与开源项目收录',
  description: '收录广东工业大学校园实用站点、开源工具与校内服务，支持纯前端手动连通性探测与 PR 投稿。',
  repoUrl: 'https://github.com/xihale/gdut-collections',
  prUrl: 'https://github.com/xihale/gdut-collections/pulls',
  contributingUrl: 'https://github.com/xihale/gdut-collections/blob/main/CONTRIBUTING.md',
  footerNote: '欢迎广工学子投稿收录实用站点与开源项目',
} as const

export function siteUrlLabel(url: string): string {
  try {
    const parsed = new URL(url)
    return parsed.host + (parsed.pathname !== '/' ? parsed.pathname : '')
  } catch {
    return url.replace(/^https?:\/\//, '')
  }
}

export function repoLabel(url: string): string {
  try {
    const parsed = new URL(url)
    if (parsed.hostname === 'github.com') {
      return parsed.pathname.replace(/^\/+|\/+$/g, '')
    }
    return parsed.host + parsed.pathname.replace(/\/+$/, '')
  } catch {
    return url
  }
}
