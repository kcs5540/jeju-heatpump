"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, PhoneCall, Send, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, type SectorKey } from "@/config/siteConfig";

interface ConsultFormSectionProps {
  selectedSector: SectorKey;
  onSelectSector: (sector: SectorKey) => void;
  prefilledNote: string;
}

const REGION_OPTIONS = [
  "제주시 동지역",
  "제주시 읍·면 (애월·조천·한림·구좌 등)",
  "서귀포시 동지역",
  "서귀포시 읍·면 (성산·표선·안덕·대정 등)",
];

function formatKoreanPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export function ConsultFormSection({
  selectedSector,
  onSelectSector,
  prefilledNote,
}: ConsultFormSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [region, setRegion] = useState(REGION_OPTIONS[0]);
  const [note, setNote] = useState(prefilledNote);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (prefilledNote) {
      setNote(prefilledNote);
    }
  }, [prefilledNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, "");

    if (!trimmedName) {
      setError("성함 또는 상호명을 입력해 주세요.");
      return;
    }
    if (digits.length < 10) {
      setError("연락 가능한 휴대폰 번호를 정확히 입력해 주세요.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  return (
    <section id="consult-form" className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-lg">
        <div className="bg-[hsl(218,68%,15%)] px-6 py-7 text-white sm:px-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#ff859d]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>
              {SITE_CONFIG.company.name} {SITE_CONFIG.manager.name}{" "}
              {SITE_CONFIG.manager.role} 직통 접수
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
            전화번호만 남기면 무료 현장 실사·보조금 안내
          </h2>
          <p className="mt-2 text-sm text-white/80">
            본사 콜센터가 아닌 <strong>{SITE_CONFIG.manager.name} 전담 매니저</strong>에게
            바로 연결되어 빠르고 정확하게 상담해 드립니다.
          </p>

          {/* Prominent Direct Call Card */}
          <a
            href={SITE_CONFIG.manager.phoneHref}
            className="btn-premium mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm hover:bg-white/15 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-white shadow-md">
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white/75">
                  {SITE_CONFIG.company.name} · {SITE_CONFIG.manager.name}{" "}
                  {SITE_CONFIG.manager.role}
                </p>
                <p className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                  {SITE_CONFIG.manager.phoneDisplay}
                </p>
              </div>
            </div>
            <span className="inline-flex w-full items-center justify-center rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-primary shadow-sm sm:w-auto sm:text-sm">
              터치 시 바로 전화 연결 →
            </span>
          </a>
        </div>

        <div className="p-6 sm:p-10">
          {submitted ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center sm:p-8">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-primary">
                무료 현장 실사 상담 접수가 완료되었습니다
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                <strong>{name}</strong>님 ({phone})의 상담 요청이{" "}
                <strong>
                  {SITE_CONFIG.company.name} {SITE_CONFIG.manager.name} 전담 매니저
                </strong>
                에게 전달되었습니다.
              </p>
              <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={SITE_CONFIG.manager.phoneHref}
                  className="btn-premium inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>급하신 경우 바로 전화하기</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setPhone("");
                  }}
                  className="rounded-xl border border-border bg-white px-5 py-3 text-sm font-bold text-foreground hover:bg-muted"
                >
                  추가 접수하기
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Sector Quick Pills */}
              <div>
                <span className="block text-xs font-bold text-primary sm:text-sm">
                  사업군 선택 <span className="text-accent">*</span>
                </span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {[
                    { key: "residential" as SectorKey, label: "주택용" },
                    { key: "welfare" as SectorKey, label: "사회복지시설" },
                    { key: "commercial" as SectorKey, label: "소상공인·숙박" },
                  ].map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => onSelectSector(item.key)}
                      className={`rounded-xl border py-2.5 text-xs font-bold transition-all sm:text-sm ${
                        selectedSector === item.key
                          ? "border-accent bg-accent/10 text-accent"
                          : "border-border bg-background text-foreground/80 hover:border-primary/40"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="consult-name"
                    className="block text-xs font-bold text-primary sm:text-sm"
                  >
                    성함 또는 업체·시설명 <span className="text-accent">*</span>
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    required
                    placeholder="예: 홍길동 / 제주오션펜션"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="consult-phone"
                    className="block text-xs font-bold text-primary sm:text-sm"
                  >
                    휴대폰 번호 <span className="text-accent">*</span>
                  </label>
                  <input
                    id="consult-phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    placeholder="010-0000-0000"
                    value={phone}
                    onChange={(e) => setPhone(formatKoreanPhone(e.target.value))}
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="consult-region"
                  className="block text-xs font-bold text-primary sm:text-sm"
                >
                  설치 예정 지역
                </label>
                <select
                  id="consult-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                >
                  {REGION_OPTIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="consult-note"
                  className="block text-xs font-bold text-primary sm:text-sm"
                >
                  문의 내용 (선택)
                </label>
                <textarea
                  id="consult-note"
                  rows={2}
                  placeholder="예: 기름보일러 교체 희망, 45평 단독주택입니다."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-bold text-accent sm:text-sm">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="btn-premium flex w-full items-center justify-center gap-2 rounded-2xl bg-accent py-4 text-base font-extrabold text-white shadow-lg shadow-accent/25 hover:opacity-95"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{SITE_CONFIG.manager.name} 매니저에게 무료 실사 신청하기</span>
              </button>

              <p className="text-center text-[11px] text-muted-foreground">
                입력하신 연락처는 히트펌프 보조금 안내 및 현장 실사 일정 조율 목적으로만
                사용됩니다.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
