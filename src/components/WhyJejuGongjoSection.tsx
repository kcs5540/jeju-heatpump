import {
  ClipboardCheck,
  FileCheck2,
  Flame,
  ShieldCheck,
  Wind,
  Wrench,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";

const STRENGTHS = [
  {
    icon: Wind,
    title: "제주 해풍·습기 맞춤 설비 설계",
    desc: "바닷바람과 습기가 많은 제주 주거·숙박 환경을 고려해 실외기 위치 선정부터 배관 보온, 마감까지 꼼꼼하게 시공합니다.",
  },
  {
    icon: Flame,
    title: "난방·온수 동시 공급 & 배관 호환",
    desc: "기존 기름·전기보일러의 바닥 난방 배관을 최대한 활용하면서 사계절 내내 안정적인 난방과 풍부한 온수를 공급합니다.",
  },
  {
    icon: FileCheck2,
    title: "3대 사업군 보조금 기준 맞춤 안내",
    desc: "주택용, 사회복지시설, 소상공인(호텔·모텔·펜션)별로 달라지는 지원 기준과 준비 서류를 현장 실사 단계에서 정확히 안내합니다.",
  },
  {
    icon: ShieldCheck,
    title: "1995년 설립 · 제주 현지 책임 A/S",
    desc: "시공 후 연락이 끊기는 외지 업체가 아닙니다. 30년 업력의 LG전자 공식전문점 (주)제주공조가 사후관리까지 끝까지 책임집니다.",
  },
];

const PROCESS_STEPS = [
  {
    step: "STEP 01",
    icon: ClipboardCheck,
    title: "직통 접수 & 무료 현장 실사",
    desc: "오인수 전담 매니저가 현장을 방문해 전력 용량, 보일러실, 배관 상태를 무료로 점검합니다.",
  },
  {
    step: "STEP 02",
    icon: FileCheck2,
    title: "지원 조건 · 자부담금 맞춤 안내",
    desc: "건물 유형(주택/복지시설/소상공인)에 맞는 최적 용량과 예상 자부담금·절감 효과를 설명해 드립니다.",
  },
  {
    step: "STEP 03",
    icon: Wrench,
    title: "LG 정품 깔끔 시공",
    desc: "(주)제주공조 전담 시공팀이 정품 자재와 표준 공법으로 안전하고 단정하게 설치합니다.",
  },
  {
    step: "STEP 04",
    icon: ShieldCheck,
    title: "시운전 및 제주 현지 A/S",
    desc: "설치 후 충분한 시운전과 사용법 안내를 진행하며, 필요 시 제주 본사에서 신속하게 점검합니다.",
  },
];

export function WhyJejuGongjoSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* 4 Core Strengths */}
      <div className="text-center">
        <span className="inline-block rounded-full bg-accent/10 px-3.5 py-1 text-xs font-bold text-accent">
          WHY {SITE_CONFIG.company.name} × LG전자
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
          히트펌프 시공, 왜 30년 공식전문점이어야 할까요?
        </h2>
        <p className="mx-auto mt-2.5 max-w-2xl text-sm text-muted-foreground sm:text-base">
          히트펌프는 제품 성능만큼{" "}
          <strong className="text-primary">제주 현장 조건에 맞는 설계와 시공 품질</strong>이
          수명과 난방비 절감 폭을 좌우합니다.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STRENGTHS.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              className="hover-elevate rounded-2xl border border-border bg-card p-5 shadow-xs"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/8 text-primary">
                <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-extrabold text-primary">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {item.desc}
              </p>
            </article>
          );
        })}
      </div>

      {/* 4-Step Process Timeline */}
      <div className="mt-14 rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-8">
        <div className="flex flex-col justify-between gap-2 border-b border-border pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold text-accent">ONE-STOP PROCESS</p>
            <h3 className="mt-1 text-xl font-extrabold text-primary sm:text-2xl">
              실사부터 설치·사후관리까지 4단계 진행 절차
            </h3>
          </div>
          <p className="text-xs font-medium text-muted-foreground">
            복잡한 절차 없이 {SITE_CONFIG.manager.name} 전담 매니저가 순서대로 안내합니다.
          </p>
        </div>

        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.step}
                className="relative rounded-2xl bg-muted/55 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-primary px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                    {item.step}
                  </span>
                  <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                </div>
                <h4 className="mt-3 text-sm font-extrabold text-primary sm:text-base">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
