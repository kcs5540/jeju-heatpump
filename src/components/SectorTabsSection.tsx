"use client";

import Image from "next/image";
import {
  Building2,
  Check,
  ChevronRight,
  HeartHandshake,
  Home,
} from "lucide-react";
import type { SectorKey } from "@/config/siteConfig";

interface SectorDetail {
  key: SectorKey;
  label: string;
  shortLabel: string;
  badge: string;
  headline: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  highlights: string[];
  checkPoint: string;
}

const SECTORS: Record<SectorKey, SectorDetail> = {
  residential: {
    key: "residential",
    label: "① 주택용",
    shortLabel: "주택용",
    badge: "단독주택 · 전원주택 · 농가",
    headline: "기름·전기보일러 교체로 겨울 난방비 부담을 확 줄이세요",
    description:
      "제주 지역 단독주택 및 농가의 기존 보일러를 고효율 LG 공기열 히트펌프로 교체할 때, 정부·지자체 보급사업 기준에 맞춰 최적의 자부담금과 설치 방안을 설계해 드립니다.",
    image: "/images/hero_jeju_heatpump.jpg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "제주 돌담 단독주택에 설치된 LG 히트펌프 전경",
    highlights: [
      "기존 바닥 난방 배관과 온수를 동시에 안정적으로 공급",
      "화석연료(등유·LPG) 대비 유지비 절감 및 자동 운전 편의성",
      "현장 전력 용량·배관 상태 사전 무료 점검 후 정확한 견적 제시",
    ],
    checkPoint: "주택 평형과 기존 보일러 종류에 따라 지원 조건이 달라집니다.",
  },
  welfare: {
    key: "welfare",
    label: "② 사회복지시설",
    shortLabel: "사회복지시설",
    badge: "경로당 · 요양원 · 복지관 · 돌봄시설",
    headline: "어르신과 이용자가 365일 따뜻한 복지시설 맞춤 시공",
    description:
      "사회복지시설은 시설 유형과 공고 기준에 따라 별도의 보조금 지원 트랙이 적용됩니다. (주)제주공조의 30년 관공서·시설 시공 경험을 바탕으로 서류 안내부터 안전한 설비 구축까지 지원합니다.",
    image: "/images/sector_welfare_facility.jpg",
    imageWidth: 1200,
    imageHeight: 900,
    imageAlt: "제주 지역 사회복지시설 및 요양원 외관과 히트펌프 설비",
    highlights: [
      "사회복지시설 전용 보조금 기준 및 구비 절차 맞춤 상담",
      "24시간 끊김 없는 안정적 난방·급탕과 저소음 운전 환경",
      "LG전자 공식인증점의 정기 점검 및 신속한 제주 현지 A/S",
    ],
    checkPoint: "시설 규모·인가 유형에 따른 맞춤 설계 및 견적서를 제공해 드립니다.",
  },
  commercial: {
    key: "commercial",
    label: "③ 소상공인·숙박업소",
    shortLabel: "소상공인·숙박업소",
    badge: "호텔 · 모텔 · 펜션 · 게스트하우스 · 상가",
    headline: "객실 온수·난방 고정비를 줄여 수익성을 높이는 상업용 솔루션",
    description:
      "온수 사용량이 많은 제주 호텔·모텔·펜션 등 숙박업소와 소상공인 사업장을 위해 다중 히트펌프 조합 및 축열조 연동 설계를 제공합니다. 초기 투자 부담을 낮추는 지원 방향을 함께 검토해 드립니다.",
    image: "/images/shorts_hospitality.jpg",
    imageWidth: 900,
    imageHeight: 1600,
    imageAlt: "제주 해안가 호텔·펜션 숙박업소 히트펌프 시스템",
    highlights: [
      "성수기 동시 온수 사용에도 흔들림 없는 대용량 급탕 설계",
      "객실 수·보일러실 공간에 맞춘 모듈형 고효율 LG 시스템 제안",
      "영업 중단 최소화 시공 스케줄 및 소상공인 지원 조건 검토",
    ],
    checkPoint: "객실 수와 기존 보일러 용량 확인 시 가장 정확한 절감안을 받으실 수 있습니다.",
  },
};

const SECTOR_ORDER: SectorKey[] = ["residential", "welfare", "commercial"];

interface SectorTabsSectionProps {
  selectedSector: SectorKey;
  onSelectSector: (sector: SectorKey) => void;
  onRequestConsult: (sector: SectorKey) => void;
}

export function SectorTabsSection({
  selectedSector,
  onSelectSector,
  onRequestConsult,
}: SectorTabsSectionProps) {
  const active = SECTORS[selectedSector];

  const getIcon = (key: SectorKey) => {
    if (key === "residential") return Home;
    if (key === "welfare") return HeartHandshake;
    return Building2;
  };

  return (
    <section id="sectors" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="text-center">
        <span className="inline-block rounded-full bg-primary/8 px-3.5 py-1 text-xs font-bold text-primary">
          보조금 기준별 3대 맞춤 트랙
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
          우리 건물 유형에 맞는 혜택을 확인하세요
        </h2>
        <p className="mx-auto mt-2.5 max-w-2xl text-sm text-muted-foreground sm:text-base">
          히트펌프 보급사업은 대상에 따라 지원 기준과 설비 사양이 다릅니다.
          해당하는 분야를 눌러 맞춤 안내를 확인해 보세요.
        </p>
      </div>

      {/* 3-Sector Tab Buttons */}
      <div
        role="tablist"
        aria-label="히트펌프 3대 사업군 선택"
        className="mt-8 grid grid-cols-3 gap-2 rounded-2xl bg-muted p-1.5 sm:mx-auto sm:max-w-2xl"
      >
        {SECTOR_ORDER.map((key) => {
          const item = SECTORS[key];
          const Icon = getIcon(key);
          const isSelected = selectedSector === key;
          return (
              <button
                key={key}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => onSelectSector(key)}
                className={`btn-premium flex flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-2.5 text-[11px] font-bold whitespace-nowrap sm:flex-row sm:gap-1.5 sm:px-4 sm:py-3 sm:text-sm ${
                  isSelected
                    ? "bg-primary text-white shadow-md"
                    : "text-muted-foreground hover:bg-white/70 hover:text-primary"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.shortLabel}</span>
              </button>
          );
        })}
      </div>

      {/* Active Sector Card */}
      <div
        role="tabpanel"
        className="hover-elevate mt-8 grid overflow-hidden rounded-3xl border border-border bg-card shadow-sm md:grid-cols-12"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted md:col-span-5 md:aspect-auto md:h-[380px]">
          <Image
            src={active.image}
            alt={active.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 480px"
            loading="lazy"
            className="object-cover"
          />
          <div className="absolute top-3 left-3 rounded-full bg-primary/90 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
            {active.badge}
          </div>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
          <div>
            <p className="text-xs font-bold tracking-wide text-accent uppercase">
              {active.label} 맞춤 솔루션
            </p>
            <h3 className="mt-1.5 text-xl font-extrabold leading-snug text-primary sm:text-2xl">
              {active.headline}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {active.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {active.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-medium text-foreground/90">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-medium text-muted-foreground">
              ※ {active.checkPoint}
            </p>
            <button
              type="button"
              onClick={() => onRequestConsult(active.key)}
              className="btn-premium inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white shadow-sm hover:opacity-95"
            >
              <span>{active.shortLabel} 무료 실사 신청</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
