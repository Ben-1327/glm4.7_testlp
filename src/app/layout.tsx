import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP, Inter } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "学習塾向け 生成AI×学習効率化教材｜授業不要・ID課金",
  description: "生成AIを「ズル」にしない。学習効率を上げる「使い方の型」を、塾で。授業不要・8週間ID課金で、教材＋課題＋小テスト＋講師マニュアルまで一式提供。",
  keywords: "学習塾,生成AI,ChatGPT,学習効率化,AI教育,教材パッケージ,ID課金",
  authors: [{ name: "AI学習の型" }],
  creator: "AI学習の型",
  publisher: "AI学習の型",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://example.com"),
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "https://example.com",
    title: "学習塾向け 生成AI×学習効率化教材｜授業不要・ID課金",
    description: "生成AIを「ズル」にしない。学習効率を上げる「使い方の型」を、塾で。授業不要・8週間ID課金で、教材＋課題＋小テスト＋講師マニュアルまで一式提供。",
    siteName: "AI学習の型",
  },
  twitter: {
    card: "summary_large_image",
    title: "学習塾向け 生成AI×学習効率化教材｜授業不要・ID課金",
    description: "生成AIを「ズル」にしない。学習効率を上げる「使い方の型」を、塾で。",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
