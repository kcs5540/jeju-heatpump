"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "기존 기름·전기보일러를 쓰던 집인데 바닥 배관을 다 뜯어야 하나요?",
    answer:
      "대부분의 경우 기존 주택의 바닥 난방(엑셀) 배관을 그대로 연결해 사용할 수 있습니다. 다만 보일러실 공간, 배관 노후도, 온수 탱크 설치 위치는 건물마다 다르므로 무료 현장 실사 시 오인수 매니저가 직접 확인해 드립니다.",
  },
  {
    question: "히트펌프를 사용하면 주택용 전기요금 누진세가 많이 나오지 않나요?",
    answer:
      "일반 전기보일러는 전기를 직접 열로 바꾸지만, 공기열 히트펌프는 외부 공기 중의 열을 끌어와 에너지 효율이 훨씬 높습니다. 특히 정부·지자체 보급 기준에 맞는 전용 설비의 경우 한전 별도 계량기를 통해 일반용 전기요금 체계가 적용되어 주택용 누진세 부담을 피할 수 있는 경우가 많습니다. 건물 전력 여건과 계약 종별은 무료 현장 실사 시 오인수 매니저가 정확히 점검해 드립니다.",
  },
  {
    question: "주택용, 사회복지시설, 소상공인(호텔·모텔·펜션)은 지원 기준이 다른가요?",
    answer:
      "네, 보급사업 공고 및 대상 유형에 따라 지원 기준, 필요 서류, 권장 설비 용량이 달라집니다. 특히 숙박업소나 복지시설은 온수·난방 사용량이 많아 다중·대용량 설계가 필요할 수 있으므로 해당 사업군을 선택해 맞춤 상담을 받아보시는 것이 가장 정확합니다.",
  },
  {
    question: "무료 현장 실사만 먼저 받아보고 설치 여부를 결정해도 되나요?",
    answer:
      "물론입니다. 현장 실사와 예상 자부담금·견적 안내에는 별도 비용이 들지 않습니다. 정확한 견적과 절감 효과를 확인하신 뒤 충분히 비교하고 결정하실 수 있습니다.",
  },
  {
    question: "설치 후 고장이나 점검(A/S)은 어디에서 해주나요?",
    answer: `1995년 설립된 LG전자 공식시스템전문점 ${SITE_CONFIG.company.name} 본사(제주시 연삼로92)와 전담팀이 제주 현지에서 직접 사후관리를 지원합니다. LG 정품 장비 보증과 더불어 지역 전문점의 빠른 대응을 받으실 수 있습니다.`,
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-16">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/8 px-3.5 py-1 text-xs font-bold text-primary">
          <HelpCircle className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          자주 묻는 질문
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
          시공 전 가장 많이 궁금해하시는 내용
        </h2>
      </div>

      <div className="mt-8 space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-colors"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
              >
                <span className="text-sm font-bold text-primary sm:text-base">
                  <span className="mr-2 font-extrabold text-accent">Q.</span>
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-accent" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="border-t border-border/70 bg-muted/35 px-5 py-4 text-xs leading-relaxed text-muted-foreground sm:px-6 sm:text-sm">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
