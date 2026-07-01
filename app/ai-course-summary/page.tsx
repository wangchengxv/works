import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import {
  Bot,
  BrainCircuit,
  Boxes,
  CheckCheck,
  Database,
  FileText,
  Layers3,
  Rocket,
  Server,
  Sparkles,
  TerminalSquare,
} from "lucide-react";

import { CoursePosterCarousel } from "@/components/portfolio/course-poster-carousel";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "AI开发课程经验总结 | 王成旭",
  description:
    "将 AI 开发课程内容整理为适合前端展示的专题网页，覆盖方法论、开发 SOP、提示词模板与上线检查表。",
};

const principles = [
  {
    title: "先讲清楚，再让 AI 动手",
    body: "不要一上来就说“帮我做个网站”。先把用户、目标、页面、数据、完成标准说清楚，AI 才能稳定执行。",
    icon: BrainCircuit,
  },
  {
    title: "文档不是形式，是 AI 的记忆",
    body: "需求说明、技术栈、目录结构、代码规范、测试清单，本质都是给 AI 的上下文和边界，而不是给老板看的漂亮废话。",
    icon: FileText,
  },
  {
    title: "先跑通 MVP，再做视觉和扩展",
    body: "第一目标不是大而全，而是先让项目能打开、能运行、能保存、能展示。活下来之后，再去变好看、变强大。",
    icon: Rocket,
  },
  {
    title: "人负责判断，AI 负责执行",
    body: "AI 可以写文档、搭骨架、补接口、修报错；人要负责方向、验收、审美、权衡和最终交付结果。",
    icon: Bot,
  },
];

const workflow = [
  {
    step: "01",
    title: "讲清需求",
    detail: "说清给谁用、解决什么问题、页面有哪些、是否要存数据、做到什么算完成。",
  },
  {
    step: "02",
    title: "生成文档",
    detail: "先让 AI 输出需求分析、技术栈、目录结构、代码规范、测试清单。",
  },
  {
    step: "03",
    title: "搭建骨架",
    detail: "先生成目录、路由、基础组件和最小页面，不要一口气把所有功能堆满。",
  },
  {
    step: "04",
    title: "跑通项目",
    detail: "安装依赖、启动项目、看终端和预览页，先确认它真的活着。",
  },
  {
    step: "05",
    title: "小步迭代",
    detail: "一次只改一个小目标，看变更、看报错、看页面结果，不要重写整个项目。",
  },
  {
    step: "06",
    title: "上线展示",
    detail: "静态项目关注构建产物和域名；动态项目多关注前端、后端、数据库、反向代理和日志。",
  },
];

const docPack = [
  "需求说明：做什么、给谁用、完成标准",
  "技术栈说明：前端、后端、数据库、依赖",
  "目录结构：文件怎么放、命名怎么统一",
  "代码规范：哪些能改、哪些别碰、注释和风格要求",
  "测试清单：每个功能如何验证真的可用",
];

const stackCards = [
  {
    label: "前端",
    value: "React + TypeScript",
    note: "主流、资料多、AI 熟悉度高，适合从页面原型快速走向可运行项目。",
    icon: Layers3,
  },
  {
    label: "样式",
    value: "Tailwind CSS + 组件库",
    note: "更容易统一 spacing、颜色、组件状态，也方便 AI 按规则持续追加页面。",
    icon: Sparkles,
  },
  {
    label: "后端",
    value: "Python + FastAPI",
    note: "接口语义清晰，适合快速做 CRUD、登录、文件上传和 AI 能力接入。",
    icon: Server,
  },
  {
    label: "数据库",
    value: "MySQL / PostgreSQL",
    note: "能真实保存数据、支撑多人访问，是从 Demo 走向可上线产品的关键一层。",
    icon: Database,
  },
];

const projectTypes = [
  {
    title: "静态项目",
    description:
      "数据通常写死或本地存在，适合作品集、宣传页、简历页、单页展示。优点是快、简单、容易上线。",
    bullets: [
      "可以有交互，但不一定需要数据库",
      "适合先做展示型页面和品牌页",
      "上线链路更短，验证速度更快",
    ],
  },
  {
    title: "动态项目",
    description:
      "需要后端和数据库配合，适合 Todo、日记系统、登录系统、管理后台和可持续运营产品。",
    bullets: [
      "需要真实保存数据",
      "多人访问时数据要保持一致",
      "通常要处理增删改查、权限、日志和部署联调",
    ],
  },
];

const roleCards = [
  {
    title: "前端像店面",
    body: "负责页面展示、交互体验、表单输入、结果反馈，让用户看得到、点得到、用得起来。",
  },
  {
    title: "后端像店员",
    body: "负责接收请求、处理业务逻辑、生成返回结果，对接数据库和文件服务。",
  },
  {
    title: "数据库像仓库",
    body: "负责把数据长期保存下来，让用户下次再来时，状态、内容和记录都还在。",
  },
];

const apiMethods = [
  { method: "GET", meaning: "获取数据", example: "打开页面时拉取文章列表、用户信息、项目详情" },
  { method: "POST", meaning: "新增数据", example: "新增日记、发布作品、创建任务" },
  { method: "PUT / PATCH", meaning: "修改数据", example: "更新资料、改状态、修正文案" },
  { method: "DELETE", meaning: "删除数据", example: "删除项目、清空记录、移除附件" },
];

const promptTemplates = [
  {
    title: "开局模板",
    content: `我是一个偏零基础的使用者，想做一个真实可用的 Web 应用。
主题是【你的项目】。
请先不要写代码，先输出：
1. 需求分析
2. 页面结构
3. 数据结构
4. 技术栈建议
5. 开发步骤
6. 测试清单
要求：语言简单、少废话、适合 AI IDE 执行。`,
  },
  {
    title: "文档整理模板",
    content: `请用 Harness 工程理念，把上面的内容整理成项目文档。
至少包含：
- 需求说明
- 技术栈说明
- 目录结构
- 代码规范
- 测试清单`,
  },
  {
    title: "报错修复模板",
    content: `这是当前报错信息，请先定位原因，不要重写整个项目。
请给我：
1. 问题根因
2. 最小修改方案
3. 需要修改的文件
4. 修复后如何验证`,
  },
];

const deploymentChecklist = [
  "静态项目：构建产物是否正确生成，资源路径是否可访问",
  "动态项目：前端是否能请求到正确的后端地址",
  "后端服务是否真的启动，端口和环境变量是否一致",
  "数据库是否连接成功，表结构和数据权限是否正确",
  "域名、证书、反向代理是否配置完成",
  "日志中是否还有隐藏报错，浏览器控制台是否干净",
];

const takeaways = [
  "不是先把编程全学完再做项目，而是先做项目，再在问题里补知识。",
  "AI 最适合做大量重复执行，人最适合做判断、审美和验收。",
  "能运行、能保存、能上线，才算真的完成，不是只做出一张截图。",
];

const anchorLinks = [
  { label: "课程总纲", href: "#hero" },
  { label: "经验图集", href: "#gallery" },
  { label: "方法论", href: "#principles" },
  { label: "6步闭环", href: "#workflow" },
  { label: "技术栈", href: "#stack" },
  { label: "开发理解", href: "#architecture" },
  { label: "提示词模板", href: "#prompts" },
  { label: "上线检查", href: "#deploy" },
];

export default function AiCourseSummaryPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground" id="main-content">
      <div className="noise-mask pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(201,168,108,0.18),transparent_28%),radial-gradient(circle_at_80%_10%,rgba(201,168,108,0.12),transparent_24%)]" />

      <section className="relative scroll-mt-24 border-b border-border/70 px-6 pb-16 pt-14 md:px-12 md:pb-20 md:pt-16" id="hero">
        <div className="mx-auto grid max-w-[1440px] gap-10 xl:grid-cols-[1.2fr_300px]">
          <div>
            <div className="inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-primary">
              <Sparkles className="size-3.5" />
              AI 开发课程经验总结
            </div>

            <h1 className="title-balance mt-8 max-w-[11ch] text-[clamp(44px,7vw,110px)] font-black leading-[0.88] tracking-[-0.05em]">
              把想法讲清楚，
              <br />
              再让 <span className="text-primary">AI 稳定执行</span>
            </h1>

            <p className="mt-8 max-w-3xl text-base leading-8 text-foreground/72 md:text-lg">
              这页把 AI 编程课程里最值得复用的内容，整理成一套适合展示和复盘的前端专题页：
              从需求拆解、Harness 文档、最小可运行版本，到前后端数据库理解、提示词模板和上线检查表。
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg">
                <Link href="/">
                  返回作品集
                  <span className="text-base leading-none">↗</span>
                </Link>
              </Button>
              <Button asChild className="bg-background/45 text-foreground/86" size="lg" variant="outline">
                <Link href="/ai-course-ppt">
                  在线浏览PPT
                  <span className="text-base leading-none">↗</span>
                </Link>
              </Button>
              <Button asChild className="bg-card/40" size="lg" variant="outline">
                <a href="#prompts">
                  直接看模板
                  <span className="text-base leading-none">↓</span>
                </a>
              </Button>
            </div>

            <div className="mt-10 grid gap-3 md:grid-cols-3">
              <MetricCard label="课程核心" value="需求先行" />
              <MetricCard label="执行方式" value="文档约束 AI" />
              <MetricCard label="验收标准" value="能上线才算完成" />
            </div>
          </div>

          <aside className="xl:pt-4">
            <div className="glass-panel sticky top-8 rounded-[28px] bg-card/30 p-5">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
                阅读导航
              </p>
              <div className="mt-5 space-y-2">
                {anchorLinks.map((item) => (
                  <a
                    className="interactive-focus group flex items-center justify-between rounded-2xl border border-transparent px-3 py-3 text-sm text-muted-foreground transition-[background-color,border-color,color] hover:border-border hover:bg-background/60 hover:text-foreground"
                    href={item.href}
                    key={item.href}
                  >
                    <span>{item.label}</span>
                    <span className="text-primary/70 transition group-hover:translate-x-0.5 group-hover:text-primary">
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="relative scroll-mt-24 border-b border-border/70 px-6 py-16 md:px-12 md:py-20" id="gallery">
        <div className="mx-auto max-w-[1440px]">
          <SectionEyebrow icon={Sparkles}>经验图集</SectionEyebrow>
          <SectionTitle
            title="把经验做成图，更适合在 Vibe Coding 页面里展示和复盘。"
            description="这组图像素材统一替换为更贴合主题的占位海报，并放进课程总结页里做成轮播展示，便于你后续继续补充真实案例图或方法论图。"
          />

          <div className="mt-10">
            <CoursePosterCarousel />
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-24 border-b border-border/70 px-6 py-16 md:px-12 md:py-20" id="principles">
        <div className="mx-auto max-w-[1440px]">
          <SectionEyebrow icon={Bot}>方法论</SectionEyebrow>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionTitle
              title="AI 编程真正有用的，不是工具名，而是流程和约束。"
              description="工具会换，模型会换，但“先理清、再文档化、再执行、再验收”这套节奏，才是可复制的能力。"
            />
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {principles.map((item) => (
              <PrincipleCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-24 border-b border-border/70 px-6 py-16 md:px-12 md:py-20" id="workflow">
        <div className="mx-auto max-w-[1440px]">
          <SectionEyebrow icon={Boxes}>6 步开发闭环</SectionEyebrow>
          <SectionTitle
            title="每次做项目，都按同一条线走。"
            description="先讲清需求，再生成文档，再让 AI 动手。不要让它一上来就自由发挥。"
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {workflow.map((item) => (
              <div
                className="glass-panel panel-elevated rounded-[28px] p-6"
                key={item.step}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.12em] text-primary">
                    第 {item.step} 步
                  </span>
                  <span className="text-4xl font-black tracking-[-0.06em] text-foreground/10">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-bold tracking-[-0.04em]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
            <InfoPanel
              title="最小文档底座"
              subtitle="这 5 份不是流程负担，而是让 AI 少猜、少乱改、少浪费 Token 的关键。"
            >
              <div className="grid gap-3">
                {docPack.map((item) => (
                  <div
                    className="panel-soft bg-card/70 px-5 py-4 text-sm leading-7 text-foreground/80"
                    key={item}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </InfoPanel>

            <InfoPanel
              title="一句话理解这套方法"
              subtitle="先立规矩，再让 AI 干活。"
            >
              <p className="text-sm leading-7 text-muted-foreground">
                不加文档时，AI 像临场做新题，容易忘前文、乱改结构、风格漂移。
                加了文档以后，AI 更像提前看过题库，知道目标、文件位置和哪些地方不能乱碰。
              </p>
            </InfoPanel>
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-24 border-b border-border/70 px-6 py-16 md:px-12 md:py-20" id="stack">
        <div className="mx-auto max-w-[1440px]">
          <SectionEyebrow icon={Layers3}>技术栈</SectionEyebrow>
          <SectionTitle
            title="别追最强，先选最稳。"
            description="AI 最擅长主流技术栈。越主流，资料越多，报错越容易查，部署路径也更成熟。"
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
            {stackCards.map((item) => (
              <PrincipleCard key={item.label} title={`${item.label} · ${item.value}`} body={item.note} icon={item.icon} />
            ))}
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {projectTypes.map((item) => (
              <InfoPanel key={item.title} subtitle={item.description} title={item.title}>
                <div className="space-y-3">
                  {item.bullets.map((bullet) => (
                    <div
                      className="panel-soft px-4 py-3 text-sm text-foreground/78"
                      key={bullet}
                    >
                      {bullet}
                    </div>
                  ))}
                </div>
              </InfoPanel>
            ))}
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-24 border-b border-border/70 px-6 py-16 md:px-12 md:py-20" id="architecture">
        <div className="mx-auto max-w-[1440px]">
          <SectionEyebrow icon={Server}>开发理解</SectionEyebrow>
          <SectionTitle
            title="不用先精通所有代码，但要知道系统各层在干什么。"
            description="理解骨架，才能在 AI 报错时知道问题大概卡在哪一层，而不是彻底失控。"
          />

          <div className="mt-10 grid gap-5 xl:grid-cols-[1fr_1.1fr]">
            <div className="grid gap-5">
              {roleCards.map((item) => (
                <InfoPanel key={item.title} title={item.title}>
                  <p className="text-sm leading-7 text-muted-foreground">{item.body}</p>
                </InfoPanel>
              ))}
            </div>

            <InfoPanel
              subtitle="后端最常做的事，本质上就是对数据做增删改查。"
              title="接口方法的基本认知"
            >
              <div className="grid gap-3">
                {apiMethods.map((item) => (
                  <div
                    className="panel-soft grid gap-3 p-4 md:grid-cols-[140px_160px_1fr]"
                    key={item.method}
                  >
                    <div className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                      {item.method}
                    </div>
                    <div className="text-sm font-medium text-foreground/90">{item.meaning}</div>
                    <div className="text-sm leading-7 text-muted-foreground">{item.example}</div>
                  </div>
                ))}
              </div>
            </InfoPanel>
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-24 border-b border-border/70 px-6 py-16 md:px-12 md:py-20" id="prompts">
        <div className="mx-auto max-w-[1440px]">
          <SectionEyebrow icon={TerminalSquare}>提示词模板</SectionEyebrow>
          <SectionTitle
            title="好的提示词不是“更长”，而是更清楚。"
            description="把人类会在项目 kickoff 时说的话，说清楚给 AI，就比一句“帮我做”强很多。"
          />

          <div className="mt-10 grid gap-5 xl:grid-cols-3">
            {promptTemplates.map((item) => (
            <div className="glass-panel rounded-[28px] p-5 md:p-6" key={item.title}>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
                  {item.title}
                </p>
                <pre className="panel-soft mt-5 overflow-x-auto bg-background/88 p-5 text-sm leading-7 text-foreground">
                  <code>{item.content}</code>
                </pre>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-24 border-b border-border/70 px-6 py-16 md:px-12 md:py-20" id="deploy">
        <div className="mx-auto max-w-[1440px]">
          <SectionEyebrow icon={Rocket}>上线检查</SectionEyebrow>
          <SectionTitle
            title="项目不部署，就只是你电脑里的半成品。"
            description="真正的交付，不是“我这里能看”，而是别人打开链接也能看、接口也能通、数据也能保存。"
          />

          <div className="mt-10 grid gap-5 xl:grid-cols-[1fr_0.9fr]">
            <InfoPanel
              subtitle="静态和动态项目都适用，但动态项目会多出后端、数据库、反向代理和日志排查。"
              title="上线前最后检查"
            >
              <div className="grid gap-3">
                {deploymentChecklist.map((item) => (
                  <div
                    className="panel-soft flex items-start gap-3 px-4 py-4"
                    key={item}
                  >
                    <CheckCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span className="text-sm leading-7 text-foreground/80">{item}</span>
                  </div>
                ))}
              </div>
            </InfoPanel>

            <InfoPanel
              subtitle="适合挂在页面结尾，作为真正能指导执行的结论。"
              title="三个关键提醒"
            >
              <div className="space-y-3">
                {takeaways.map((item, index) => (
                  <div
                    className="panel-soft bg-card/70 px-4 py-4 text-sm leading-7 text-foreground/82"
                    key={item}
                  >
                    <span className="mr-2 text-primary">0{index + 1}</span>
                    {item}
                  </div>
                ))}
              </div>
            </InfoPanel>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1440px] rounded-[28px] border border-primary/20 bg-gradient-to-br from-primary/[0.12] via-card/80 to-card/50 p-8 md:p-12">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-primary">
            收尾提醒
          </p>
          <h2 className="title-balance mt-4 max-w-4xl text-[clamp(34px,5vw,64px)] font-black leading-[1] tracking-[-0.05em]">
            AI 不是替你思考，
            <br />
            而是放大你把想法变成结果的速度。
          </h2>
          <p className="mt-6 max-w-3xl text-sm leading-8 text-foreground/78 md:text-base">
            当你能把需求、边界、结构、验证方式讲清楚，AI 就不只是一个聊天工具，
            而会变成你的文档助理、开发助理、测试助理和交付助理。
            真正的优势，不是多懂一个模型名字，而是更快把想法落成可运行、可展示、可上线的产品。
          </p>
        </div>
      </section>
    </main>
  );
}

function SectionEyebrow({
  children,
  icon: Icon,
}: {
  children: React.ReactNode;
  icon: LucideIcon;
}) {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-border/70 bg-card/70 px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-primary">
      <Icon className="size-3.5" />
      {children}
    </div>
  );
}

function SectionTitle({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-4xl">
      <h2 className="title-balance mt-6 max-w-[16ch] text-[clamp(34px,5vw,64px)] font-black leading-[0.96] tracking-[-0.05em]">
        {title}
      </h2>
      <p className="mt-5 max-w-3xl text-sm leading-8 text-muted-foreground md:text-base">
        {description}
      </p>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass-panel rounded-[28px] bg-card/30 px-4 py-4">
      <p className="text-[11px] font-semibold tracking-[0.12em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-2 text-xl font-bold tracking-[-0.04em] md:text-2xl">{value}</p>
    </div>
  );
}

function PrincipleCard({
  title,
  body,
  icon: Icon,
}: {
  title: string;
  body: string;
  icon: LucideIcon;
}) {
  return (
    <div className="glass-panel panel-elevated rounded-[28px] p-5 md:p-6">
      <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
        <Icon className="size-5" />
      </div>
      <h3 className="mt-5 text-2xl font-bold tracking-[-0.04em]">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{body}</p>
    </div>
  );
}

function InfoPanel({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="glass-panel rounded-[28px] p-5 md:p-6">
      <h3 className="title-balance text-[28px] font-bold tracking-[-0.04em]">{title}</h3>
      {subtitle ? (
        <p className="mt-3 text-sm leading-7 text-muted-foreground">{subtitle}</p>
      ) : null}
      <div className="mt-5">{children}</div>
    </div>
  );
}
