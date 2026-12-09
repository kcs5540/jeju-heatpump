import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { SITE_CONFIG } from "@/config/siteConfig";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-noto-sans-kr",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.seo.url),
  title: SITE_CONFIG.seo.title,
  description: SITE_CONFIG.seo.description,
  keywords: [
    "제주 히트펌프",
    "제주공조",
    "LG전자 공식전문점",
    "히트펌프 보조금",
    "제주 주택 히트펌프",
    "제주 숙박업소 히트펌프",
    "사회복지시설 히트펌프",
  ],
  openGraph: {
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/images/hero_jeju_heatpump.jpg",
        width: 1200,
        height: 675,
        alt: "(주)제주공조 LG전자 공식전문점 제주 히트펌프 시공",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${SITE_CONFIG.company.name} ${SITE_CONFIG.company.teamName}`,
    description: SITE_CONFIG.seo.description,
    foundingDate: String(SITE_CONFIG.company.foundedYear),
    telephone: SITE_CONFIG.manager.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressRegion: "제주특별자치도",
      addressCountry: "KR",
    },
  };

  return (
    <html lang="ko" className={`${notoSansKr.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
