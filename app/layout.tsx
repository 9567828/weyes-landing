import "../styles/style.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://weyes.co.kr"),

  title: "WEYES | 스마트 마케팅 광고대행사",
  description: "대량문자, 타켓문자, CPA, 퍼포먼스마케팅, 광고회사",
  icons: {
    icon: "/imgs/favicon/favicon.ico",
  },
  openGraph: {
    title: "WEYES | 위예스 마케팅 파트너",
    description: "스마트 마케팅 광고대행사",
    url: "weyes.co.kr",
    siteName: "위예스(WEYES)",
    images: [
      {
        url: "/imgs/og_poster.png",
        width: 1200,
        height: 600,
        alt: "위예스 광고대행사",
      },
    ],
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
