/**
 * 사이트 공통 설정. 브랜드 문구·링크의 단일 출처.
 * 정본: PRD.md §1, 브랜드 자료.
 */
export const siteConfig = {
  name: "YouDefine",
  fullName: "YouDefine by You쌤융합교육원",
  slogan: "AI is what YOU define",
  description:
    "교육, 콘텐츠, AI 자동화, 지식, 프로젝트를 하나의 운영 체계로 연결하는 YouDefine의 통합 디지털 허브",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "ko_KR",
  contactEmail: "yousam4u@gmail.com",
  links: {
    youtube: "https://youtube.com/@Yousam4u",
    blog: "https://youssaem.tistory.com",
    linktree: "https://litt.ly/yousam",
  },
} as const;
