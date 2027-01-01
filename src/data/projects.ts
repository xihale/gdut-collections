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
    repoUrl: 'https://github.com/gdut-network-manager/gdut-speedtest',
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
  {
    slug: 'repo-gdut',
    name: 'GDUT 开源制品库',
    tagline: '校内开源制品代理库，加速 Maven、npm、Go、crates.io 等依赖下载。',
    description:
      '由广工学生网管队维护的校内包代理仓库，支持 Maven、npm、NuGet、Composer、Go 与 crates.io 等常用生态。',
    highlights: [
      '支持多语言主流包管理器代理',
      '校内直连拉取依赖高速稳定',
    ],
    url: 'https://repo.gdut.edu.cn/',
    campusOnly: true,
    campusNote: '仅广工校园网内可访问。',
    category: '资源共享',
    tags: ['npm', 'Maven', 'Go', '校内'],
    author: '广工学生网管队',
  },
  {
    slug: 'registry-gdut',
    name: 'GDUT 容器镜像库',
    tagline: '校内容器镜像加速与浏览服务，方便快速拉取 Docker 镜像。',
    description:
      '广东工业大学校内容器镜像库及配套 Web 浏览器，由学生网管队维护，用于加速校内容器镜像拉取。',
    highlights: [
      '校内高速拉取常用容器镜像',
      '配套开源镜像浏览前端',
    ],
    url: 'https://registry.gdut.edu.cn/',
    repoUrl: 'https://github.com/gdut-network-manager/mirrors-gdut-registry-browser',
    campusOnly: true,
    campusNote: '仅广工校园网内可访问。',
    category: '资源共享',
    tags: ['Docker', 'OCI', '镜像', '校内'],
    author: '广工学生网管队',
  },
  {
    slug: 'gdut-ham-wiki',
    name: '广工无线电社 Wiki',
    tagline: '广工无线电社维护的业余无线电知识库与社团维基。',
    description:
      '基于 Wiki.js 搭建的广东工业大学无线电社知识库，整理业余无线电入门、考证与硬件实践资料。',
    highlights: [
      '内容托管在 GitHub，持续更新',
      '涵盖业余无线电知识与社团文档',
    ],
    url: 'https://argdut.bi7khi.xyz',
    repoUrl: 'https://github.com/GDUTRadioClub/GDUT_HAM-Wiki',
    campusOnly: false,
    category: '社团组织',
    image: '/images/argdutwiki.webp',
    tags: ['无线电', 'Wiki', '社团'],
    author: 'GDUTRadioClub',
  },
  {
    slug: 'gdut-adsec',
    name: 'A&D 攻防工作室',
    tagline: '广工网络安全工作室，归档 ADCTF 与「网安卫士」历届题目与题解。',
    description:
      '广东工业大学 A&D 攻防工作室开源组织，持续整理校内 CTF 赛事（ADCTF、GDUTCSCTF）题目源码与官方 Writeup。',
    highlights: [
      '完整归档 2024–2026 校内 CTF 赛题',
      '附带官方与选手 Writeup，适合网安入门练习',
    ],
    url: 'https://github.com/GDUT-ADSec',
    repoUrl: 'https://github.com/GDUT-ADSec',
    campusOnly: false,
    category: '社团组织',
    tags: ['CTF', '网络安全', 'Writeup'],
    author: 'GDUT-ADSec',
  },
  {
    slug: 'gdut-radio-club',
    name: '广工无线电社',
    tagline: '广东工业大学无线电社开源组织，相关社团项目整理与归档',
    description:
      '广东工业大学信息工程学院无线电社开源组织，整理业余无线电入门、考证与硬件实践资料。',
    highlights: [
      '广工无线电社开源仓库组织',
      '项目入门指导与公益项目源代码',
    ],
    url: 'https://github.com/GDUTRadioClub',
    repoUrl: 'https://github.com/GDUTRadioClub',
    campusOnly: false,
    category: '社团组织',
    tags: ['无线电', '电子技术', '嵌入式开发'],
    author: 'GDUTRadioClub',
  },
  {
    slug: 'gdutday',
    name: '日在广工',
    tagline: '广工民间校园服务开源组织，维护小程序、课表库与资料存盘。',
    description:
      '由广工同学发起的开源校园服务组织，包含「日在广工」小程序前后端、课表工具及 gdut-lib 课程资料仓库。',
    highlights: [
      '开源校园服务小程序前后端代码',
      '附带 gdut-lib 课程资料归档',
    ],
    url: 'https://github.com/gdutday',
    repoUrl: 'https://github.com/gdutday',
    campusOnly: false,
    category: '社团组织',
    tags: ['小程序', '校园服务', '资料库'],
    author: 'gdutday',
  },
  {
    slug: 'gdutthesis-word',
    name: 'GDUT Word 论文模板',
    tagline: '90+ Star 广东工业大学毕业论文 Word 模板，开箱即用。',
    description:
      '与 gdutthesis（LaTeX 版）同作者维护的广工毕业论文 Word 模板，适合习惯使用 Word 排版的同学。',
    highlights: [
      '预置广工学位论文样式与段落格式',
      '与 LaTeX 版同步参考学校规范',
    ],
    url: 'https://github.com/sikouhjw/gdutthesis-Word',
    repoUrl: 'https://github.com/sikouhjw/gdutthesis-Word',
    campusOnly: false,
    category: '学术模板',
    tags: ['Word', '毕业论文', '模板'],
    author: 'sikouhjw',
    license: 'LPPL-1.3c',
  },
  {
    slug: 'overleaf-in-gdut',
    name: 'Overleaf in GDUT',
    tagline: '广东工业大学校内 Overleaf 服务，支持 LaTeX 在线编辑与编译。',
    description:
      '提供基于 ShareLatex 的 LaTeX 全量在线编辑与编译服务，方便广工学子进行论文写作与排版  。',
    highlights: [
      '支持校园网重定向告诉访问',
      '不限次数在线编辑与编译 LaTeX 文档',
    ],
    url: 'https://overleaf.bi7khi.xyz',
    repoUrl: 'https://overleaf.bi7khi.xyz',
    campusOnly: false,
    category: '论文编辑与渲染',
    tags: ['ShareLatex', '毕业论文'],
    author: 'BI7KHI',
    license: 'AGPL-3.0 license',
  },
  {
    slug: 'gdut-undergraduate-thesis',
    name: 'GDUT 本科论文模板',
    tagline: '面向广工本科生的毕业论文 LaTeX / Word 双模板，近期持续维护。',
    description:
      '整理广东工业大学本科毕业论文格式规范的开源模板仓库，同时提供 LaTeX 与 Word 版本供选择。',
    highlights: [
      '同时包含 LaTeX 与 Word 两种格式',
      '2026 年仍有更新维护',
    ],
    url: 'https://github.com/Gnomeek/GDUT-UndergraduateThesis',
    repoUrl: 'https://github.com/Gnomeek/GDUT-UndergraduateThesis',
    campusOnly: false,
    category: '学术模板',
    tags: ['LaTeX', 'Word', '本科毕设'],
    author: 'Gnomeek',
    license: 'LPPL-1.3c',
  },
  {
    slug: 'gdut-physics-report',
    name: '大学物理实验报告',
    tagline: '广工大学物理实验报告与数据处理参考，含表格模板与图示。',
    description:
      '整理广东工业大学大学物理实验的数据处理表格、图表与 Markdown 报告示例，供预习和写作参考。',
    highlights: [
      '附带实验数据处理表格模板',
      '结构清晰的 Markdown 报告参考',
    ],
    url: 'https://github.com/BI7KHI/GDUT_Physics-Experiment-Report',
    repoUrl: 'https://github.com/BI7KHI/GDUT_Physics-Experiment-Report',
    campusOnly: false,
    category: '学习资料',
    tags: ['大物实验', '数据处理', '报告'],
    author: 'BI7KHI',
  },
  {
    slug: 'gdut-ai-materials',
    name: '广工 AI 专业资料',
    tagline: '广工人工智能专业实验、课设与课程复习资料整理。',
    description:
      '广东工业大学人工智能专业本科课程相关的实验、课设与期末复习资料开源归档。',
    highlights: [
      '覆盖 AI 专业核心实验与课设',
      '便于期末复习与课程参考',
    ],
    url: 'https://github.com/ouweibiao/GDUT_AI1',
    repoUrl: 'https://github.com/ouweibiao/GDUT_AI1',
    campusOnly: false,
    category: '学习资料',
    tags: ['人工智能', '实验', '复习资料'],
    author: 'ouweibiao',
  },
  {
    slug: 'gdut-cs-materials',
    name: '广工计科课程资料',
    tagline: '广工计算机科学与技术专业课程资料归档整理。',
    description:
      '面向广工计科专业的课程学习文件归档整理，补充近年课程作业、课件与复习资料。',
    highlights: [
      '近年更新，贴近当前培养方案',
      '结构清晰便于按课程检索',
    ],
    url: 'https://github.com/Ar9on/GDUT-CS-Materials',
    repoUrl: 'https://github.com/Ar9on/GDUT-CS-Materials',
    campusOnly: false,
    category: '学习资料',
    tags: ['计科', '课程资料', '归档'],
    author: 'Ar9on',
  },
  {
    slug: 'gdut-gpa-calculator',
    name: 'GDUT 学分计算工具',
    tagline: '广工乘方教务系统学分与绩点计算小工具。',
    description:
      '面向广工教务系统的轻量学分与 GPA 统计工具，方便核算修读学分与绩点。',
    highlights: [
      '适配广工乘方教务系统',
      '开源轻量，便于自查学分进度',
    ],
    url: 'https://github.com/GDUTMeow/GPACalculator',
    repoUrl: 'https://github.com/GDUTMeow/GPACalculator',
    campusOnly: false,
    category: '学习工具',
    tags: ['GPA', '学分', '教务'],
    author: 'GDUTMeow',
  },
]

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}
