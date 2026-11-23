import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { site } from "@/data/site";
import { pageTitle, socialImageAlt } from "@/lib/content";
import { Providers } from "./providers";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: pageTitle,
  description: site.seoDescription,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  // These images are generated at build time by app/og.png, app/favicon.png and app/apple-touch-icon.png.
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png", sizes: "64x64" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.name,
    title: pageTitle,
    description: site.seoDescription,
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: socialImageAlt, type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: site.seoDescription,
    images: [{ url: "/og.png", alt: socialImageAlt }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f7f7" },
    { media: "(prefers-color-scheme: dark)", color: "#0e141b" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // next-themes sets the theme class on <html> before hydration.
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </body>
    </html>
  );
}
