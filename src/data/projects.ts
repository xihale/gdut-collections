export interface ProjectItem {
  slug: string
  name: string
  tagline: string
  description: string
  highlights?: string[]
  url: string
  probeUrl?: string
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
    tagline: '专为广工学子打造的 Android 离线课表与日程生活助手，2.88 MiB，无广告、不接受捐款。',
    description:
      'Goke 工课是一款面向广东工业大学学生的轻量级 Android 应用，围绕教务课表导入、离线日程查看与日常校园提醒构建，安装包仅 2.88 MiB，坚持无广告、无后台常驻与不接受捐款的纯粹体验。',
    highlights: [
      '离线优先：课表与日程数据本地存储，无网环境也可秒开查阅',
      '极致轻量：安装包体积仅 2.88 MiB，无冗余权限与推送',
      '纯粹开源：无广告、不接受捐款，按 Goke-NC-SA-2.0 协议开放源码',
    ],
    url: 'https://goke.xeed.ink',
    repoUrl: 'https://github.com/xihale/goke',
    campusOnly: false,
    category: '学习工具',
    tags: ['课表', 'Android', '离线'],
    image: '/images/goke.webp',
    imageAlt: 'Goke 工课今日课表界面预览',
    author: 'xihale',
    license: 'Goke-NC-SA-2.0',
  },
  {
    slug: 'droprelay',
    name: 'DropRelay',
    tagline: '校内点对点文件直传：拖入文件对 6 位码，字节经 WebRTC 直达对端，服务器零落盘。',
    description:
      'DropRelay 是部署于校内网络环境的浏览器点对点文件直传工具。发送方拖入文件生成 6 位配对码，接收方输入配对码后即可通过 WebRTC DataChannel 建立端到端传输通道，文件字节不经过服务器落盘，充分利用校内高速内网带宽。',
    highlights: [
      '浏览器直传：无需安装客户端，打开网页即可跨设备收发文件',
      '服务器零落盘：信令仅负责配对握手，文件字节经 WebRTC 直达对端',
      '校内低延迟：依托广工校园网内网链路，大文件传输稳定高速',
    ],
    url: 'https://drop.fg.xihale.top',
    repoUrl: 'https://github.com/xihale/droprelay',
    campusOnly: true,
    campusNote: '域名含 .fg.，部署于校内网络环境，仅支持广工校园网内访问。',
    category: '实用工具',
    tags: ['文件直传', 'WebRTC', 'P2P', '校内'],
    image: '/images/droprelay.webp',
    imageAlt: 'DropRelay 点对点文件直传界面预览',
    author: 'xihale',
  },
  {
    slug: 'shareweb',
    name: 'ShareWeb 校内做种站',
    tagline: '校内静态资源目录与 P2P 接力下载站，基于 DropRelay 内核，支持实时搜索与整夹打包。',
    description:
      'ShareWeb 是面向广工校内的静态资源目录与 P2P 接力下载站，基于 DropRelay 内核构建。支持按目录浏览、实时关键字搜索与整个文件夹打包下载，并在校内节点间进行 P2P 接力分发。',
    highlights: [
      '实时检索：快速定位目录树中的学习资料、软件镜像与共享文件',
      '整夹打包：支持多文件与子目录一键打包获取',
      'P2P 接力：基于 DropRelay 内核，校内多端下载时可协同加速',
    ],
    url: 'https://share.fg.xihale.top',
    repoUrl: 'https://github.com/xihale/droprelay',
    campusOnly: true,
    campusNote: '域名含 .fg.，部署于校内网络环境，仅支持广工校园网内访问。',
    category: '资源共享',
    tags: ['目录共享', 'P2P 做种', '校内'],
    author: 'xihale',
  },
]

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}
