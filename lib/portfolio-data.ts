import { z } from "zod";

import { projectDetails } from "@/lib/project-details";

export const projectCategorySchema = z.enum([
  "ai",
  "iot",
  "fullstack",
  "hardware",
]);

const projectMetricSchema = z.object({
  value: z.string(),
  label: z.string(),
});

const projectTimelineItemSchema = z.object({
  label: z.string(),
  title: z.string(),
  description: z.string(),
});

const projectSectionSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  description: z.string(),
  bullets: z.array(z.string()),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  caption: z.string().optional(),
  imagePosition: z.enum(["left", "right"]).optional(),
});

const projectVersionSchema = z.object({
  id: z.string(),
  label: z.string(),
  title: z.string(),
  subtitle: z.string(),
  summary: z.string(),
  coverImage: z.string(),
  coverImageAlt: z.string(),
  gallery: z.array(z.string()),
  deliverables: z.array(z.string()),
  metrics: z.array(projectMetricSchema),
  timeline: z.array(projectTimelineItemSchema),
  outcomes: z.array(z.string()),
  sections: z.array(projectSectionSchema),
});

const projectDetailSchema = z.object({
  intro: z.string(),
  role: z.string(),
  deliverables: z.array(z.string()),
  stack: z.array(z.string()),
  metrics: z.array(projectMetricSchema),
  outcomes: z.array(z.string()),
  timeline: z.array(projectTimelineItemSchema),
  sections: z.array(projectSectionSchema),
  versions: z.array(projectVersionSchema).optional(),
});

const projectSchema = z.object({
  slug: z.string(),
  category: projectCategorySchema,
  accent: z.string(),
  year: z.string(),
  title: z.string(),
  subtitle: z.string(),
  summary: z.string(),
  tags: z.array(z.string()),
  layoutClass: z.string(),
  coverImage: z.string().optional(),
  coverPosition: z.string().optional(),
  coverGradient: z.string().optional(),
  gallery: z.array(z.string()).optional(),
  detail: projectDetailSchema,
});

const skillGroupSchema = z.object({
  label: z.string(),
  items: z.array(z.string()),
});

const statSchema = z.object({
  value: z.number(),
  suffix: z.string(),
  label: z.string(),
});

const contactLinkSchema = z.object({
  label: z.string(),
  href: z.string(),
});

const portfolioSchema = z.object({
  hero: z.object({
    range: z.string(),
    description: z.string(),
    email: z.string(),
    phone: z.string(),
  }),
  about: z.object({
    paragraphs: z.array(z.string()),
    skillGroups: z.array(skillGroupSchema),
    stats: z.array(statSchema),
  }),
  contactLinks: z.array(contactLinkSchema),
  projects: z.array(projectSchema),
});

export type Project = z.infer<typeof projectSchema>;
export type ProjectCategory = z.infer<typeof projectCategorySchema>;
export type ProjectVersion = z.infer<typeof projectVersionSchema>;
export type PortfolioData = z.infer<typeof portfolioSchema>;

const rawPortfolioData = {
  hero: {
    range: "Portfolio · 2019—2026",
    description: "嵌入式 / AI / 前端 开发工程师\n物联网全栈开发 · AI应用落地",
    email: "15689881587@88.com",
    phone: "15689881587",
  },
  about: {
    paragraphs: [
      "我是王成旭，2000 年生，山东潍坊人，临沂大学机械电子工程专业本科毕业，GPA 3.85 / 88.6 分。方向为嵌入式 / AI / 前端开发工程师。",
      "目前在济南泉晓电器设备有限公司担任 AI 部门负责人，主导多个 AI + 物联网项目的全栈开发与落地。擅长将 AI 能力融入企业级应用，实现从需求分析到部署发布的端到端交付。",
      "技术栈覆盖 Vue3、SpringBoot、FastAPI、Electron 前后端全栈，以及 ESP32 / STM32 嵌入式硬件开发。已发表 2 篇第一作者论文，拥有 2 项实用新型专利，并持续进行高强度系统化学习。",
    ],
    skillGroups: [
      {
        label: "Frontend & Tools",
        items: [
          "React",
          "Next.js",
          "TypeScript",
          "TailwindCSS",
          "shadcn/ui",
          "Figma",
        ],
      },
      {
        label: "Backend & AI",
        items: [
          "SpringBoot",
          "SpringAI",
          "FastAPI",
          "Python",
          "Java",
          "MySQL",
          "DeepSeek API",
          "Linux",
        ],
      },
      {
        label: "Embedded & IoT",
        items: [
          "ESP32/ESP8266",
          "STM32",
          "Arduino",
          "NB-IoT",
          "MQTT",
          "EDA",
          "Sensor Fusion",
        ],
      },
    ],
    stats: [
      { value: 3, suffix: "+", label: "年项目经验" },
      { value: 15, suffix: "+", label: "项目交付数量" },
      { value: 240, suffix: "+", label: "付费课程学习" },
      { value: 10, suffix: "+", label: "获奖 / 专利 / 论文" },
    ],
  },
  contactLinks: [
    { label: "手机", href: "tel:15689881587" },
    { label: "邮箱", href: "mailto:15689881587@88.com" },
    { label: "Gitee", href: "#" },
    { label: "GitHub", href: "#" },
  ],
  projects: [
    {
      slug: "aioffice",
      category: "ai",
      accent: "linear-gradient(135deg,#0d0d0d,#1f4cff)",
      year: "2025",
      title: "AI办公提效平台",
      subtitle: "企业全部门数据打通 · SpringAI",
      summary:
        "在 CRM、BPM、ERP 基础上构建统一办公门户，集成 AI 对话、商务部工具集、番茄钟 Todo、ERP 智能助手与跨系统数据联动，形成更贴近真实办公节奏的桌面工作台。",
      tags: ["AI应用", "SaaS", "SpringAI"],
      layoutClass: "md:col-span-6 xl:col-span-5 aspect-[4/5]",
      coverImage: "/images/projects/aioffice-cover-20260620.jpg",
      coverPosition: "center top",
      gallery: [
        "/images/projects/aioffice-screen-01.jpg",
        "/images/projects/aioffice-screen-02.jpg",
        "/images/projects/aioffice-screen-03.jpg",
        "/images/projects/aioffice-screen-04.jpg",
        "/images/projects/aioffice-screen-05.jpg",
      ],
      detail: projectDetails.aioffice,
    },
    {
      slug: "miioo-agic-2-0",
      category: "ai",
      accent: "linear-gradient(135deg,#05070c 0%,#0b1d22 52%,#12303a 100%)",
      year: "2026",
      title: "MiiOO AGIC 2.0 创作工作台",
      subtitle: "API / 剧本 / 主体 / 分镜 / 资产完整生产链路",
      summary:
        "围绕 AI 图像与短视频创作场景，把 1.0 的工作流骨架继续推进到 2.0 创作工作台，逐步打通 API 配置、项目中心、剧本、主体、分镜与资产沉淀的连续链路。",
      tags: ["AI应用", "创作工具", "工作流设计"],
      layoutClass: "md:col-span-6 xl:col-span-7 aspect-[16/10]",
      coverImage: "/images/projects/miioo-agic/v1-0/home-hero.png",
      coverPosition: "center",
      gallery: [
        "/images/projects/miioo-agic/v1-0/project-list.png",
        "/images/projects/miioo-agic/v1-0/api-config.png",
        "/images/projects/miioo-agic/v1-0/script-workflow.png",
        "/images/projects/miioo-agic/v1-0/character-library.png",
        "/images/projects/miioo-agic/v1-0/storyboard-workbench.png",
        "/images/projects/miioo-agic/v1-0/creation-assets.png",
        "/images/projects/miioo-agic/v1-0/project-assets.png",
      ],
      detail: projectDetails["miioo-agic-2-0"],
    },
    {
      slug: "miioo-agic-1-0",
      category: "ai",
      accent: "linear-gradient(135deg,#05070c 0%,#0b1d22 52%,#12303a 100%)",
      year: "2025",
      title: "MiiOO AGIC 1.0 初版方案",
      subtitle: "工作流骨架与能力结构整理",
      summary:
        "围绕 AI 图像与短视频创作场景，先把首页、项目中心、配置中心、剧本、主体、分镜和资产沉淀这些核心模块的关系梳理清楚，验证整套创作工作台应该如何组织。",
      tags: ["AI应用", "创作工具", "工作流设计"],
      layoutClass: "md:col-span-6 xl:col-span-5 aspect-[4/5]",
      coverImage: "/images/projects/miioo-agic/v0-1/attachment-10.png",
      coverPosition: "center",
      gallery: Array.from({ length: 20 }, (_, index) =>
        `/images/projects/miioo-agic/v0-1/attachment-${String(index + 1).padStart(2, "0")}.png`,
      ),
      detail: projectDetails["miioo-agic-1-0"],
    },
    {
      slug: "bidtool",
      category: "ai",
      accent: "linear-gradient(135deg,#0c1c31,#1a4664)",
      year: "2025",
      title: "标书AI自动化辅写工具",
      subtitle: "Vue3 + FastAPI + Electron",
      summary:
        "针对工程类项目标书写作痛点，开发垂直 AI Agent 桌面工具。支持高并发施工方案生成、技术规范批量响应、RAG 知识库、PDF 转 Word、Markdown 转网页等能力。",
      tags: ["AI Agent", "桌面端", "Electron"],
      layoutClass: "md:col-span-6 xl:col-span-5 aspect-[4/5]",
      coverImage: "/images/projects/bid-01.png",
      coverPosition: "center top",
      gallery: [
        "/images/projects/bid-01.png",
        "/images/projects/bid-02.png",
        "/images/projects/bid-03.png",
        "/images/projects/bid-04.png",
        "/images/projects/bid-05.png",
        "/images/projects/bid-06.png",
      ],
      detail: projectDetails.bidtool,
    },
    {
      slug: "mes",
      category: "ai",
      accent: "linear-gradient(135deg,#0d1422 0%,#16345f 50%,#27496e 100%)",
      year: "2026",
      title: "屹昂能源 MES+ERP+AI",
      subtitle: "一体化生产执行管理系统",
      summary:
        "面向制造型能源企业，主导覆盖销售、合同、采购、仓储、生产、质检全链路的一体化管理平台建设，从需求分析、方案设计到前后端与数据库落地，再到 AI 功能接入和部署发布，全程负责并交付。",
      tags: ["AI应用", "全栈开发", "企业级"],
      layoutClass: "md:col-span-6 xl:col-span-7 aspect-[16/9]",
      coverGradient:
        "linear-gradient(135deg, rgba(7,15,28,0.98), rgba(23,52,95,0.9)), url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1920&auto=format&fit=crop')",
      coverPosition: "center",
      detail: projectDetails.mes,
    },
    {
      slug: "cable",
      category: "iot",
      accent: "linear-gradient(135deg,#03131d,#0aa5d9)",
      year: "2025",
      title: "电缆隧道分布式在线监测",
      subtitle: "国家电网聊城供电公司",
      summary:
        "为国家电网聊城供电公司定制开发电缆隧道在线监测系统，负责监测大屏、设备管理、历史记录、多类传感监测页面，以及风机、水箱、照明等联动控制器方案设计与前端落地。",
      tags: ["物联网", "监测平台", "软硬件全栈"],
      layoutClass: "md:col-span-6 aspect-[16/9]",
      coverImage: "/images/projects/cable-cover-20260621.png",
      coverPosition: "center top",
      gallery: [
        "/images/projects/cable-cover-20260621.png",
        "/images/projects/cable/cable-01.jpg",
        "/images/projects/cable/cable-02.jpg",
        "/images/projects/cable/cable-03.jpg",
        "/images/projects/cable/cable-04.jpg",
        "/images/projects/cable/cable-05.jpg",
        "/images/projects/cable/cable-06.jpg",
        "/images/projects/cable/cable-07.jpg",
        "/images/projects/cable/cable-08.jpg",
        "/images/projects/cable/cable-09.jpg",
        "/images/projects/cable/cable-10.jpg",
      ],
      detail: projectDetails.cable,
    },
    {
      slug: "jining-cable",
      category: "iot",
      accent: "linear-gradient(135deg,#04111b,#0d2d4c 55%,#0dd8ff 100%)",
      year: "2025",
      title: "电缆通道在线检测软硬件一体化项目",
      subtitle: "国家电网济宁局",
      summary:
        "面向国家电网济宁局电缆通道场景，完成在线检测软硬件一体化项目交付，涵盖监控大盘、设备状态展示、历史回溯图表以及多传感器监测数据的统一接入与可视化表达。",
      tags: ["物联网", "监测大屏", "软硬件一体化"],
      layoutClass: "md:col-span-6 aspect-[16/10]",
      coverImage: "/images/projects/jining-cable-01.png",
      coverPosition: "center top",
      gallery: [
        "/images/projects/jining-cable-01.png",
        "/images/projects/jining-cable-02.png",
        "/images/projects/jining-cable-03.png",
        "/images/projects/jining-cable-04.png",
      ],
      detail: projectDetails["jining-cable"],
    },
    {
      slug: "seal",
      category: "hardware",
      accent: "linear-gradient(135deg,#17130d,#7b5c1d)",
      year: "2025",
      title: "电缆隧道密封在线检测",
      subtitle: "ESP32S3 · 卡尔曼滤波 · IP68",
      summary:
        "针对电缆井密封性差、缺乏实时监控等痛点，研发模块化电缆沟穿孔密封装置，集成漏水、震动、位移、电缆状态等传感器，支持 WiFi / NB-IoT 数据上报与异常预警。",
      tags: ["ESP32", "传感器融合", "低功耗"],
      layoutClass: "md:col-span-6 aspect-[3/2]",
      coverImage: "/images/projects/seal-03.jpg",
      coverPosition: "center",
      gallery: [
        "/images/projects/seal-01.jpg",
        "/images/projects/seal-02.jpg",
        "/images/projects/seal-04.jpg",
        "/images/projects/seal-05.jpg",
        "/images/projects/seal-06.jpg",
        "/images/projects/seal-07.jpg",
      ],
      detail: projectDetails.seal,
    },
    {
      slug: "bird",
      category: "hardware",
      accent: "linear-gradient(135deg,#082425,#0c5b4a)",
      year: "2025–2026",
      title: "输电线路智能驱鸟装置",
      subtitle: "山东黄金电力 · 声光驱鸟",
      summary:
        "专为输电线路研发的智能驱鸟产品，整合太阳能供电、智能储能控制、红外感应识别与夜间断电策略，配套超声波驱鸟与激光爆闪灯，形成声光双重驱鸟体系。",
      tags: ["硬件设计", "太阳能", "智能控制"],
      layoutClass: "md:col-span-6 aspect-[3/2]",
      coverImage: "/images/projects/bird-01.jpg",
      coverPosition: "center",
      gallery: [
        "/images/projects/bird-01.jpg",
        "/images/projects/bird-02.jpg",
        "/images/projects/bird-03.jpeg",
        "/images/projects/bird-04.jpeg",
        "/images/projects/bird-05.png",
        "/images/projects/bird-06.png",
      ],
      detail: projectDetails.bird,
    },
    {
      slug: "iotcollection",
      category: "hardware",
      accent: "linear-gradient(135deg,#101728,#2a2a5a)",
      year: "2022–2024",
      title: "物联网硬件项目合集",
      subtitle: "台灯 · 智慧农业 · 无人机",
      summary:
        "独立完成多个物联网硬件项目的实物制作与调试，涵盖智能护眼台灯、智慧农业控制系统、四旋翼无人机、智能垃圾桶等，覆盖 STM32 / ESP8266、无线通信与传感器融合。",
      tags: ["嵌入式", "STM32", "实物制作"],
      layoutClass: "md:col-span-6 xl:col-span-7 aspect-[16/9]",
      coverImage: "/images/projects/iotcollection-01.png",
      coverPosition: "center",
      gallery: [
        "/images/projects/iotcollection-01.png",
        "/images/projects/iotcollection-02.png",
        "/images/projects/iotcollection-03.png",
        "/images/projects/iotcollection-04.png",
        "/images/projects/iotcollection-05.png",
        "/images/projects/iotcollection-06.png",
        "/images/projects/iotcollection-07.png",
        "/images/projects/iotcollection-08.png",
        "/images/projects/iotcollection-09.png",
        "/images/projects/iotcollection-10.png",
      ],
      detail: projectDetails.iotcollection,
    },
    {
      slug: "downloader",
      category: "fullstack",
      accent: "linear-gradient(135deg,#08111d,#0f2c48 52%,#1398d8 100%)",
      year: "2026",
      title: "All-in-One Downloader",
      subtitle: "Twitter (X) / Bilibili / YouTube 视频下载器",
      summary:
        "围绕社媒视频下载场景，独立完成多平台解析下载工具的产品整理与前端落地，统一 Twitter (X)、Bilibili、YouTube 链接输入、下载触发与结果反馈体验，做成一款偏轻量但交互完整的 Vibe Coding 作品。",
      tags: ["Vibe Coding作品", "下载工具", "多平台解析"],
      layoutClass: "md:col-span-6 xl:col-span-5 aspect-[16/10]",
      coverImage: "/images/projects/all-in-one-downloader.png",
      coverPosition: "center",
      gallery: ["/images/projects/all-in-one-downloader.png"],
      detail: projectDetails.downloader,
    },
    {
      slug: "aigc-album",
      category: "iot",
      accent: "linear-gradient(135deg,#0a1628 0%,#1a3a5c 52%,#3d8bfd 100%)",
      year: "2026",
      title: "AIGC 电子相册",
      subtitle: "ESP32 圆形终端 · 管理后台 · 软硬一体",
      summary:
        "围绕 AIGC 内容展示场景，完成猫耳圆形 ESP32 智能显示终端与配套管理后台的软硬件一体化交付，覆盖设备监测、素材库、音乐、OTA 升级与 Agent 等模块，让电子相册具备远程运维与内容更新能力。",
      tags: ["AIGC", "ESP32", "软硬一体"],
      layoutClass: "md:col-span-6 xl:col-span-7 aspect-[16/10]",
      coverImage: "/images/projects/aigc-album/device-cover.png",
      coverPosition: "center",
      gallery: [
        "/images/projects/aigc-album/device-cover.png",
        "/images/projects/aigc-album/dashboard.jpg",
      ],
      detail: projectDetails["aigc-album"],
    },
  ],
} satisfies PortfolioData;

export async function getPortfolioData() {
  await new Promise((resolve) => setTimeout(resolve, 180));

  return portfolioSchema.parse(rawPortfolioData);
}
