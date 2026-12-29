import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://countercrave.com"),
  title: {
    default: "CounterCrave Kitchen Guides",
    template: "%s | CounterCrave",
  },
  description:
    "Decision-first kitchen appliance buying guides for air fryers, blenders, coffee makers, rice cookers, vacuum sealers, wine coolers and pizza ovens.",
  verification: {
    google: "TPJQ3AAhOE3MGPQ8eUaA5USsGJGeGnnqg3l5X3qQbe4",
    other: {
      "p:domain_verify": "fe7f21393a09739cfcc573a36b218824",
      "yandex-verification": "b1779c9d0b90d4ad",
      "naver-site-verification": "606a4ecae5315c7ca598f28bb5fd3e3b2ab618e6",
    },
  },
  alternates: {
    types: {
      "application/rss+xml": [{ url: "/rss.xml", title: "CounterCrave Kitchen Guides" }],
    },
  },
  openGraph: {
    type: "website",
    siteName: "CounterCrave",
    locale: "en_US",
    title: "CounterCrave Kitchen Guides",
    description: "Choose kitchen appliances by portions, space, cleanup and the food you actually make.",
    images: [{ url: "/countercrave-og.png", width: 1200, height: 630, alt: "CounterCrave kitchen buying guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CounterCrave Kitchen Guides",
    description: "Clear kitchen appliance picks, tradeoffs and long-form buyer guides.",
    images: ["/countercrave-og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/favicon.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://m.media-amazon.com" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=IBM+Plex+Mono:wght@500&display=swap"
        />
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-53T44X6M');`,
          }}
        />
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-53T44X6M"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
