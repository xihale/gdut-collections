export const SITE = {
  title: 'GDUT Collections',
  subtitle: '广工站点收录',
  description: '广东工业大学实用站点与开源项目收录。',
  repoUrl: 'https://github.com/xihale/gdut-collections',
  prUrl: 'https://github.com/xihale/gdut-collections/pulls',
  contributingUrl: 'https://github.com/xihale/gdut-collections/blob/main/CONTRIBUTING.md',
  footerNote: '接受投稿',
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
