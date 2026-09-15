/**
 * 공개 GNB + 관리자 Sidebar 정의.
 * 정본: PRD.md §4·§5, ARCHITECTURE.md §5-1 (URL 맵).
 * URL을 바꿀 때는 ARCHITECTURE.md를 먼저 고치고 여기를 맞춘다.
 */

export type NavItem = {
  label: string;
  href: string;
  /** 외부 앱 런처 등 새 탭으로 여는 항목 */
  external?: boolean;
  children?: NavItem[];
};

/** EDUCATION 슬러그 8종 = lectures.category 값 (DECISIONS D-08) */
export const EDUCATION_CATEGORIES = [
  { slug: "generative-ai", label: "생성형 AI 교육" },
  { slug: "ai-convergence", label: "AI 활용 융합교육" },
  { slug: "canva", label: "Canva 교육" },
  { slug: "notion", label: "Notion 교육" },
  { slug: "vibe-coding", label: "바이브코딩" },
  { slug: "drone", label: "드론·코딩 교육" },
  { slug: "training", label: "교사·강사 연수" },
  { slug: "institution", label: "기관 출강" },
] as const;

export type EducationCategory = (typeof EDUCATION_CATEGORIES)[number]["slug"];

export const publicNav: NavItem[] = [
  { label: "HOME", href: "/" },
  {
    label: "ABOUT",
    href: "/about",
    children: [
      { label: "YouDefine 소개", href: "/about/youdefine" },
      { label: "You쌤 소개", href: "/about/youssaem" },
      { label: "브랜드 스토리", href: "/about/story" },
      { label: "Vision & Mission", href: "/about/vision" },
      { label: "활동 및 경력", href: "/about/career" },
    ],
  },
  {
    label: "EDUCATION",
    href: "/education",
    children: EDUCATION_CATEGORIES.map((c) => ({
      label: c.label,
      href: `/education/${c.slug}`,
    })),
  },
  {
    label: "SOLUTIONS",
    href: "/solutions",
    children: [
      { label: "AI 업무 자동화", href: "/solutions/automation" },
      { label: "1인 강사 자동화", href: "/solutions/instructor" },
      { label: "AI Agent", href: "/solutions/agent" },
      { label: "Notion 시스템", href: "/solutions/notion-system" },
      { label: "콘텐츠 자동화", href: "/solutions/content-automation" },
      { label: "AI Workflow", href: "/solutions/workflow" },
      { label: "맞춤형 AI 시스템", href: "/solutions/custom-ai" },
    ],
  },
  {
    label: "PROJECTS",
    href: "/projects",
    children: [
      { label: "YouDefine AI OS", href: "/projects/youdefine-ai-os" },
      { label: "AfterSchool Engine", href: "/projects/afterschool-engine" },
      { label: "YouRecall", href: "/projects/yourecall" },
      { label: "AI Education Lab", href: "/projects/ai-education-lab" },
      { label: "Publishing", href: "/projects/publishing" },
      { label: "Experiments", href: "/projects/experiments" },
    ],
  },
  {
    label: "INSIGHTS",
    href: "/insights",
    children: [
      { label: "Blog", href: "/insights/blog" },
      { label: "AI Trend", href: "/insights/trends" },
      { label: "Tutorials", href: "/insights/tutorials" },
      { label: "Guides", href: "/insights/guides" },
      { label: "Prompt Library", href: "/insights/prompts" },
      { label: "Templates", href: "/insights/templates" },
      { label: "YouTube", href: "/insights/youtube" },
    ],
  },
  {
    label: "CONTACT",
    href: "/contact",
    children: [
      { label: "일반 문의", href: "/contact" },
      { label: "강의 문의", href: "/contact/lecture" },
      { label: "프로젝트 문의", href: "/contact/project" },
      { label: "협업 문의", href: "/contact/collaboration" },
    ],
  },
];

export type SidebarSection = { title: string; items: NavItem[] };

/** 관리자 Sidebar 최종안 (PRD §5). 외부 앱은 런처 페이지로 연결 (D-03·D-04) */
export const adminSidebar: SidebarSection[] = [
  { title: "OVERVIEW", items: [{ label: "Dashboard", href: "/admin" }] },
  {
    title: "EDUCATION",
    items: [
      { label: "강의 관리", href: "/admin/lectures" },
      { label: "AfterSchool Engine", href: "/admin/afterschool" },
      { label: "YouRecall", href: "/admin/yourecall" },
    ],
  },
  {
    title: "CONTENT",
    items: [
      { label: "콘텐츠 관리", href: "/admin/content" },
      { label: "SNS Automation", href: "/admin/social" },
    ],
  },
  {
    title: "AI SYSTEM",
    items: [
      { label: "Agent Manager", href: "/admin/agents" },
      {
        label: "Knowledge (AKM-You)",
        href: "/admin/knowledge",
        children: [{ label: "LLM Wiki", href: "/admin/knowledge/wiki" }],
      },
    ],
  },
  {
    title: "PROFILE",
    items: [
      { label: "자격사항", href: "/admin/qualifications" },
      { label: "활동·경력", href: "/admin/career" },
    ],
  },
  {
    title: "BUSINESS",
    items: [
      { label: "문의 관리", href: "/admin/inquiries" },
      { label: "정산 관리", href: "/admin/finance" },
    ],
  },
  { title: "SYSTEM", items: [{ label: "Settings", href: "/admin/settings" }] },
];
