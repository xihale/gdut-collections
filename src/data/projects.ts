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
  {
    slug: 'mirrors-gdut',
    name: 'GDUT 开源镜像站',
    tagline: '广工学生网管队维护的校内开源镜像站，支持多源同步与状态监控。',
    description:
      '由广东工业大学学生网管队维护的校内开源软件镜像服务，覆盖常用发行版、语言包代理（repo.gdut.edu.cn）与容器镜像库（registry.gdut.edu.cn）。',
    highlights: [
      '校内高速下载，支持 IPv4 / IPv6',
      '附带 Maven / npm / crates.io 等制品代理',
      '提供容器镜像加速与实时状态监控',
    ],
    url: 'https://mirrors.gdut.edu.cn/',
    repoUrl: 'https://github.com/chn-lee-yumi/mirrors-gdut',
    campusOnly: true,
    campusNote:
      '仅广工校园网内可访问，同步提供制品库 repo.gdut.edu.cn 与容器镜像 registry.gdut.edu.cn。',
    category: '资源共享',
    tags: ['镜像站', 'Linux', 'Docker', '校内'],
    image: '/images/mirrors-gdut.png',
    imageAlt: 'GDUT 开源镜像站首页预览',
    author: '广工学生网管队',
    license: 'GPL-3.0',
  },
  {
    slug: 'speed-gdut',
    name: 'GDUT 校内测速',
    tagline: '广工校园网内网测速站，快速检测带宽与延迟。',
    description:
      '广东工业大学校内网络测速页面，用于排查校园网上下行速率、延迟与抖动。',
    highlights: [
      '网页打开即测，无需客户端',
      '直连校内节点，反映校园网真实链路',
    ],
    url: 'https://speed.gdut.edu.cn/',
    campusOnly: true,
    campusNote: '仅广工校园网内可访问。',
    category: '实用工具',
    tags: ['测速', '校园网', '校内'],
    author: '广工学生网管队',
  },
  {
    slug: 'gdut-course',
    name: 'GDUT 计算机课程攻略',
    tagline: '1.3k+ Star 广工计算机学院课程攻略，汇总实验、试卷与课设经验。',
    description:
      '广工高星开源课程资料合集，涵盖计算机相关专业核心课程笔记、实验课设、历年试卷及校招考研经验。',
    highlights: [
      '按学年与课程分类，支持在线阅读',
      '涵盖实验报告、课程设计与复习资料',
      '社区长期共建，开源可检索',
    ],
    url: 'https://brenner8023.github.io/gdut-course/',
    repoUrl: 'https://github.com/brenner8023/gdut-course',
    campusOnly: false,
    category: '学习资料',
    tags: ['课程攻略', '试卷', '计算机'],
    author: 'brenner8023',
    license: 'MIT',
  },
  {
    slug: 'gdutthesis',
    name: 'GDUT LaTeX 论文模板',
    tagline: '320+ Star 广东工业大学毕业论文 LaTeX 模板，贴合学校格式规范。',
    description:
      '面向广工本科与研究生的毕业论文 LaTeX 模板，自动处理封面、目录、页眉页脚与参考文献排版；同作者亦维护 Word 版（gdutthesis-Word）。',
    highlights: [
      '对齐广工学位论文格式规范',
      '支持图表与参考文献自动编号',
      '配套提供 Word 模板仓库',
    ],
    url: 'https://github.com/sikouhjw/gdutthesis',
    repoUrl: 'https://github.com/sikouhjw/gdutthesis',
    campusOnly: false,
    category: '学术模板',
    tags: ['LaTeX', '毕业论文', '模板'],
    author: 'sikouhjw',
    license: 'LPPL-1.3c',
  },
  {
    slug: 'paper4gdut',
    name: 'paper4gdut',
    tagline: '广工本科毕业论文与课设报告 Typst 模板，编译快、排版简洁。',
    description:
      '基于 Typst 的广东工业大学文档模板，内置本科毕业设计（论文）与程序设计课设报告两种版式。',
    highlights: [
      '内置毕业论文与课设报告双模板',
      '符合广工字体、行距与章节规范',
      '支持 Typst 实时预览与极速编译',
    ],
    url: 'https://github.com/xihale/paper4gdut',
    repoUrl: 'https://github.com/xihale/paper4gdut',
    campusOnly: false,
    category: '学术模板',
    tags: ['Typst', '毕业论文', '课设报告'],
    image: '/images/paper4gdut.webp',
    imageAlt: 'paper4gdut Typst 排版预览',
    author: 'xihale',
  },
  {
    slug: 'gdut-course-grabber',
    name: 'GDUT 抢课助手',
    tagline: '广工教务选课辅助工具，支持二进制、Docker 与源码运行。',
    description:
      '开源的广工教务系统选课辅助工具，提供跨平台预编译二进制与 Docker 部署方式，持续维护适配教务系统。',
    highlights: [
      '提供预编译二进制，解压即用',
      '支持 Docker 一键运行',
      '持续维护，按 AGPL-3.0 开源',
    ],
    url: 'https://github.com/GDUTMeow/gdut-course-grabber',
    repoUrl: 'https://github.com/GDUTMeow/gdut-course-grabber',
    campusOnly: false,
    category: '学习工具',
    tags: ['选课', '教务', 'Docker'],
    author: 'GDUTMeow',
    license: 'AGPL-3.0',
  },
  {
    slug: 'undergrad-study-notes',
    name: '自动化 & 集成学院笔记',
    tagline: '广工自动化与集成电路学院本科课程学习笔记整理。',
    description:
      '系统整理的广东工业大学自动化学院与集成电路学院本科课程笔记，便于工科相关专业同学复习查阅。',
    highlights: [
      '覆盖自动化与集成电路主干课程',
      '结构清晰的 Markdown 笔记归档',
      'GPL-3.0 开源共享',
    ],
    url: 'https://github.com/Lawrence-Leung/undergrad_study_notes',
    repoUrl: 'https://github.com/Lawrence-Leung/undergrad_study_notes',
    campusOnly: false,
    category: '学习资料',
    tags: ['学习笔记', '自动化', '集成电路'],
    author: 'Lawrence-Leung',
    license: 'GPL-3.0',
  },
]

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}
