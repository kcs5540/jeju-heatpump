import { Phone, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteConfig";

export function Header() {
  return (
    <header className="sticky top-0 z-40 glass-header">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 group"
          aria-label={`${SITE_CONFIG.company.name} ${SITE_CONFIG.company.teamName} 홈`}
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm sm:h-10 sm:w-10">
            <ShieldCheck className="h-4 w-4 text-accent sm:h-5 sm:w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="whitespace-nowrap text-sm font-extrabold tracking-tight text-primary sm:text-base">
                {SITE_CONFIG.company.name}
              </span>
              <span className="hidden whitespace-nowrap rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-bold text-accent sm:inline-block sm:text-[11px]">
                LG공식전문점
              </span>
            </div>
            <p className="truncate text-[11px] font-medium text-muted-foreground sm:text-xs">
              {SITE_CONFIG.company.teamName}
              <span className="hidden sm:inline"> · {SITE_CONFIG.manager.name} 전담</span>
            </p>
          </div>
        </a>

        <nav aria-label="주요 바로가기" className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href="#sectors"
            className="hidden whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-muted hover:text-primary md:inline-block"
          >
            3대 지원분야
          </a>
          <a
            href="#calculator"
            className="hidden whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-muted hover:text-primary md:inline-block"
          >
            30초 절감체크
          </a>
          <a
            href={SITE_CONFIG.manager.phoneHref}
            className="btn-premium inline-flex items-center gap-1 whitespace-nowrap rounded-xl border border-primary/15 bg-white px-2.5 py-2 text-xs font-bold text-primary shadow-xs hover:bg-muted sm:gap-1.5 sm:px-3.5 sm:text-sm"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
            <span className="sm:hidden">전화</span>
            <span className="hidden sm:inline">직통전화</span>
          </a>
          <a
            href="#consult-form"
            className="btn-premium inline-flex items-center whitespace-nowrap rounded-xl bg-accent px-2.5 py-2 text-xs font-bold text-accent-foreground shadow-sm hover:opacity-95 sm:px-4 sm:text-sm"
          >
            <span className="sm:hidden">실사신청</span>
            <span className="hidden sm:inline">무료 실사신청</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
