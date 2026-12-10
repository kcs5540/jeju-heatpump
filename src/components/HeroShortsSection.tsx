"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Award,
  CheckCircle2,
  ChevronRight,
  Pause,
  Play,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG, type SectorKey } from "@/config/siteConfig";

interface ShortsSlide {
  id: number;
  sector: SectorKey;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

const SHORTS_SLIDES: ShortsSlide[] = [
  {
    id: 1,
    sector: "residential",
    badge: "주택용 보급사업",
    title: "기름·전기보일러 대신\nLG 히트펌프로 난방비 절감",
    subtitle: "제주 주택 맞춤 보급지원 안내 · 현장 실사 후 정확한 자부담금 산출",
    image: "/images/shorts_residential.jpg",
    alt: "제주 돌담 주택 외벽에 깔끔하게 설치된 LG 화이트 히트펌프 실외기",
  },
  {
    id: 2,
    sector: "welfare",
    badge: "따뜻한 바닥난방 + 온수",
    title: "사계절 쾌적한 난방·온수\n30년 제주공조 직접 시공",
    subtitle: "1995년 설립 LG전자 공식전문점의 정품 시공과 책임 사후관리",
    image: "/images/shorts_interior.jpg",
    alt: "히트펌프 난방으로 따뜻하고 쾌적한 제주 주택 실내 거실",
  },
  {
    id: 3,
    sector: "commercial",
    badge: "소상공인 · 숙박업소",
    title: "호텔·모텔·펜션 온수비\n고효율 히트펌프로 대폭 절감",
    subtitle: "소상공인·숙박업소 대용량 시스템 설계 및 오인수 매니저 직통 상담",
    image: "/images/shorts_hospitality.jpg",
    alt: "제주 해안가 부티크 펜션 및 소형 호텔에 설치된 상업용 히트펌프",
  },
];

interface HeroShortsSectionProps {
  onSelectSectorAndScroll: (sector: SectorKey) => void;
}

export function HeroShortsSection({
  onSelectSectorAndScroll,
}: HeroShortsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHORTS_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const currentSlide = SHORTS_SLIDES[activeIndex];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[hsl(218,68%,13%)] text-white"
    >
      {/* Subtle Jeju architectural background photo */}
      <Image
        src="/images/hero_jeju_heatpump.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-55"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[hsl(218,68%,10%)]/85 via-[hsl(218,68%,12%)]/65 to-[hsl(218,68%,12%)]/45"
        aria-hidden="true"
      />
      {/* Subtle ambient background glow */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[hsl(345,78%,43%,0.22)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[hsl(195,85%,45%,0.16)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-12 md:py-16">
        {/* Left: Executive Trust Copy */}
        <div className="md:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/95 backdrop-blur-sm">
            <Award className="h-4 w-4 text-accent" aria-hidden="true" />
            <span>
              {SITE_CONFIG.company.foundedYear}년 설립 ·{" "}
              {SITE_CONFIG.company.certification} {SITE_CONFIG.company.name}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            제주 히트펌프 보조금 시공,
            <br />
            <span className="text-[#ff859d]">30년 LG 공식전문점</span>에서
            <br className="sm:hidden" /> 직통으로 상담하세요
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
            주택용부터 사회복지시설, 호텔·모텔·펜션 소상공인까지 — 보조금 기준에
            맞춰{" "}
            <strong className="font-bold text-white">
              {SITE_CONFIG.manager.name} 전담 매니저
            </strong>
            가 현장 실사부터 LG 정품 시공, 사후관리까지 직접 책임집니다.
          </p>

          {/* Trust 3 Badges */}
          <ul className="mt-6 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-3 sm:text-sm">
            <li className="glass-dark-card flex items-center gap-2 rounded-xl px-3.5 py-2.5">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-emerald-400"
                aria-hidden="true"
              />
              <span className="font-semibold">1995년 설립 업력</span>
            </li>
            <li className="glass-dark-card flex items-center gap-2 rounded-xl px-3.5 py-2.5">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-emerald-400"
                aria-hidden="true"
              />
              <span className="font-semibold">3대 사업군 맞춤 지원</span>
            </li>
            <li className="glass-dark-card flex items-center gap-2 rounded-xl px-3.5 py-2.5">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-emerald-400"
                aria-hidden="true"
              />
              <span className="font-semibold">오인수 매니저 직통</span>
            </li>
          </ul>

          {/* Primary CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#consult-form"
              className="btn-premium inline-flex items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-accent/30 hover:opacity-95"
            >
              <span>10초 무료 현장 실사 신청</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.manager.phoneHref}
              className="btn-premium inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-bold text-white backdrop-blur-sm hover:bg-white/20 sm:text-base"
            >
              <PhoneCall className="h-4 w-4 text-[#ff859d]" aria-hidden="true" />
              <span>
                {SITE_CONFIG.manager.name} 직통 {SITE_CONFIG.manager.phoneDisplay}
              </span>
            </a>
          </div>
        </div>

        {/* Right: Karrot-style 9:16 Interactive Shorts Player */}
        <div className="mx-auto w-full max-w-[320px] md:col-span-5 md:max-w-[330px]">
          <div className="relative aspect-[9/16] w-full overflow-hidden rounded-3xl border border-white/20 bg-slate-950 shadow-2xl">
            <Image
              src={currentSlide.image}
              alt={currentSlide.alt}
              fill
              priority
              sizes="(max-width: 768px) 320px, 330px"
              className="object-cover transition-opacity duration-500"
            />

            {/* Top & bottom readability gradients */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/85"
              aria-hidden="true"
            />

            {/* Shorts Progress Bars */}
            <div className="absolute top-3 right-3 left-3 z-10 flex gap-1.5">
              {SHORTS_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`쇼츠 슬라이드 ${idx + 1}: ${slide.badge}`}
                  className="h-1 flex-1 overflow-hidden rounded-full bg-white/30"
                >
                  <div
                    key={`${idx}-${activeIndex}-${isPlaying}`}
                    className={`h-full rounded-full bg-white ${
                      idx < activeIndex
                        ? "w-full"
                        : idx === activeIndex
                          ? isPlaying
                            ? "animate-shorts-progress"
                            : "w-1/2"
                          : "w-0"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Shorts Top Controls */}
            <div className="absolute top-7 right-3 left-3 z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {currentSlide.badge}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? "쇼츠 일시정지" : "쇼츠 재생"}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/45 text-white hover:bg-black/70"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Bottom Shorts Caption + Direct Action */}
            <div className="absolute right-4 bottom-4 left-4 z-10">
              <p className="whitespace-pre-line text-lg font-extrabold leading-snug text-white drop-shadow">
                {currentSlide.title}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-white/85">
                {currentSlide.subtitle}
              </p>

              <button
                type="button"
                onClick={() => onSelectSectorAndScroll(currentSlide.sector)}
                className="btn-premium mt-3.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-white py-2.5 text-xs font-extrabold text-primary shadow-md hover:bg-white/95"
              >
                <span>이 유형으로 무료 견적 받기</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
          <p className="mt-2.5 text-center text-[11px] text-white/65">
            ※ 상단 막대를 눌러 3대 사업군별 안내를 바로 확인해 보세요
          </p>
        </div>
      </div>
    </section>
  );
}
