import { SITE_CONFIG } from "@/config/siteConfig";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-[hsl(218,55%,11%)] text-white/80">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold text-white">
                {SITE_CONFIG.company.name}
              </span>
              <span className="rounded-md bg-white/10 px-2 py-0.5 text-xs font-semibold text-[#ff859d]">
                {SITE_CONFIG.company.foundedYear}년 설립 ·{" "}
                {SITE_CONFIG.company.certification}
              </span>
            </div>

            <dl className="mt-4 space-y-1 text-xs leading-relaxed text-white/70 sm:text-sm">
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <div>
                  <dt className="inline font-semibold text-white/90">상호: </dt>
                  <dd className="inline">{SITE_CONFIG.company.name}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-white/90">대표자: </dt>
                  <dd className="inline">{SITE_CONFIG.company.ceoName}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-white/90">
                    사업자등록번호:{" "}
                  </dt>
                  <dd className="inline">{SITE_CONFIG.company.businessNumber}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-white/90">
                    통신판매업신고:{" "}
                  </dt>
                  <dd className="inline">{SITE_CONFIG.company.ecommerceNumber}</dd>
                </div>
              </div>
              <div>
                <dt className="inline font-semibold text-white/90">사업장 주소: </dt>
                <dd className="inline">{SITE_CONFIG.company.address}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-white/90">
                  히트펌프 전담 직통:{" "}
                </dt>
                <dd className="inline">
                  {SITE_CONFIG.manager.name} {SITE_CONFIG.manager.role} (
                  {SITE_CONFIG.manager.phoneDisplay})
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-white/75 md:max-w-xs">
            <p className="font-bold text-white">직영사업팀 안내</p>
            <p className="mt-1">
              본 페이지는 {SITE_CONFIG.company.name}{" "}
              {SITE_CONFIG.company.teamName}({SITE_CONFIG.manager.name} 전담)의
              히트펌프 보급사업 상담 전용 페이지입니다.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5 text-center text-xs text-white/50 sm:text-left">
          © {SITE_CONFIG.company.foundedYear}–2026 {SITE_CONFIG.company.name}. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
