export interface ProjectItem {
  slug: string
  name: string
  tagline: string
  description: string
  highlights?: string[]
  url: string
  repoUrl?: string
  campusOnly: boolean
  campusNote?: string
  category: string
  tags: string[]
  image?: string
  imageAlt?: string
  author?: string
  license?: string
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'goke',
    name: 'Goke 工课',
    tagline: '广工 Android 离线课表与日程，2.88 MiB，无广告。',
    description:
      '面向广工学子的轻量离线课表与日程应用，支持教务导入与日常提醒，无广告、不接受捐款。',
    highlights: [
      '离线优先，课表本地存储',
      '安装包 2.88 MiB，无广告',
      '非商业开源（Goke-NC-SA-2.0）',
    ],
    url: 'https://goke.xeed.ink',
    repoUrl: 'https://github.com/xihale/goke',
    campusOnly: false,
    category: '学习工具',
    tags: ['课表', 'Android', '离线'],
    image: '/images/goke.webp',
    imageAlt: 'Goke 工课界面预览',
    author: 'xihale',
    license: 'Goke-NC-SA-2.0',
  },
  {
    slug: 'droprelay',
    name: 'DropRelay',
    tagline: '校内 WebRTC 点对点文件直传，6 位码配对，零落盘。',
    description:
      '部署于校内网络的浏览器 P2P 文件直传工具。拖入文件生成 6 位码，对端输码直传，服务器只做信令不存文件。',
    highlights: [
      '免安装，浏览器跨端直传',
      '服务器零落盘，WebRTC 直连',
      '支持整夹收发，走校内高速内网',
    ],
    url: 'https://drop.fg.xihale.top',
    repoUrl: 'https://github.com/xihale/droprelay',
    campusOnly: true,
    campusNote: '仅广工校园网内可访问（.fg. 校内域名）。',
    category: '实用工具',
    tags: ['文件直传', 'WebRTC', 'P2P', '校内'],
    image: '/images/droprelay.webp',
    imageAlt: 'DropRelay 界面预览',
    author: 'xihale',
  },
  {
    slug: 'shareweb',
    name: 'ShareWeb',
    tagline: '校内资源目录与 P2P 接力下载站，支持搜索与整夹打包。',
    description:
      '基于 DropRelay 内核的校内目录共享站。支持实时检索、直链下载与整夹流式打包，校内下载者互为 Peer 接力加速。',
    highlights: [
      '目录浏览与实时搜索',
      '支持直链与整夹打包下载',
      '基于 DropRelay 内核，校内 P2P 接力',
    ],
    url: 'https://share.fg.xihale.top',
    repoUrl: 'https://github.com/xihale/droprelay',
    campusOnly: true,
    campusNote: '仅广工校园网内可访问（.fg. 校内域名）。',
    category: '资源共享',
    tags: ['目录共享', 'P2P 做种', '校内'],
    author: 'xihale',
  },
]

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}
