import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Noto_Sans_Myanmar, Noto_Serif_JP, Padauk } from "next/font/google";
import "./globals.css";

const garamond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-garamond-family",
});

const cormorantInvite = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-invite",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel-family",
});

const padauk = Padauk({
  subsets: ["latin", "myanmar"],
  weight: ["400", "700"],
  variable: "--font-padauk-family",
});

const notoMyanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-myanmar-family",
  display: "swap",
});

const mincho = Noto_Serif_JP({
  weight: ["400", "600"],
  variable: "--font-mincho-family",
  preload: false,
});

export const metadata: Metadata = {
  title: "LIN & HANNI — Wedding Invitation | YUIKA-JP",
  description:
    "17 Jan 2027 • Batur Tokyo — You are cordially invited to celebrate the wedding of LIN & HANNI.",
  openGraph: {
    title: "LIN & HANNI — Wedding Invitation | YUIKA-JP",
    description:
      "17 Jan 2027 • Batur Tokyo — You are cordially invited to celebrate the wedding of LIN & HANNI.",
    images: ["/og-cover.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "LIN & HANNI — Wedding Invitation | YUIKA-JP",
    description:
      "17 Jan 2027 • Batur Tokyo — You are cordially invited to celebrate the wedding of LIN & HANNI.",
    images: ["/og-cover.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="my"
      className={`${garamond.variable} ${cormorantInvite.variable} ${cinzel.variable} ${notoMyanmar.variable} ${padauk.variable} ${mincho.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
