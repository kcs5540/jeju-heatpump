export type SectorKey = "residential" | "welfare" | "commercial";

export const SITE_CONFIG = {
  company: {
    name: "(주)제주공조",
    foundedYear: 1995,
    certification: "LG전자 공식시스템전문점",
    teamName: "히트펌프 전담사업팀",
    ceoName: "박혜영",
    businessNumber: "616-81-14666",
    ecommerceNumber: "2023-제주오라-0026",
    address: "제주특별자치도 제주시 연삼로92",
    email: "jj1995@hanmail.net",
  },
  manager: {
    name: "오인수",
    role: "히트펌프 전담 매니저",
    phoneDisplay: "010-4576-8904",
    phoneHref: "tel:01045768904",
    // 추후 실제 카카오톡 오픈채팅/채널 URL로 교체하세요
    kakaoLabel: "카톡·문자 직통 상담",
  },
  seo: {
    title: "(주)제주공조 히트펌프 전담팀 | LG전자 공식전문점 · 70% 보조금 직통 상담",
    description:
      "1995년 설립 LG전자 공식전문점 (주)제주공조 히트펌프 전담사업팀. 제주 주택용·사회복지시설·소상공인(호텔·모텔·펜션) 히트펌프 보급사업 보조금 및 무료 현장 실사 직통 상담.",
    url: "https://jeju-heatpump-vert.vercel.app",
  },
} as const;
