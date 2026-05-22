import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Providers } from "@/components/providers";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl, instituteName, siteDescription } from "@/lib/utils";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl()),
  title: {
    default: `${instituteName} | Computer Training Institute`,
    template: `%s | GCTI`,
  },
  description: siteDescription,
  applicationName: "GCTI",
  keywords: [
    "GCTI",
    "Goutam Computer Training Institute",
    "computer training",
    "certification courses",
    "student management platform",
    "digital skills",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: absoluteUrl(),
    siteName: "GCTI",
    title: "Build Your Digital Future with GCTI",
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: "Build Your Digital Future with GCTI",
    description: siteDescription,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fbff" },
    { media: "(prefers-color-scheme: dark)", color: "#080b14" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen antialiased">
        <Providers>
          <JsonLd />
          <SiteHeader />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
