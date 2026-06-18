import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "首页 - Creght",
  description: "A full service marketing agency based in Chengdu. Est. 2023.",
  icons: { icon: "/seo/icon.webp", apple: "/seo/icon.webp" },
  openGraph: {
    type: "article",
    title: "首页 - Creght",
    siteName: "Creght",
    url: "https://pzpgctk7p1ea.site.creght.cn/",
  },
  twitter: { card: "summary_large_image", site: "Creght", title: "首页 - Creght" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh" className={`${montserrat.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
