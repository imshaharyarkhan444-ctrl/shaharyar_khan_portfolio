
import type { Metadata, Viewport } from "next";
import { Syne, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/lib/smooth-scroll";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";

const display = Syne({
  subsets: ["latin"],
  variable: "--font-display-var",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://shaharyar-khan-portfolio.vercel.app";

const title = "Shaharyar Khan | Full-Stack Developer, Karachi";

const description =
  "Full-stack developer from Karachi building secure, fast web apps and business software with React, Next.js and ASP.NET Core. HR and payroll, clinic and billing systems in daily production.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Shaharyar Khan" },
  description,
  keywords: [
    "Shaharyar Khan",
    "Full-Stack Developer",
    "Next.js developer Karachi",
    "React developer",
    "ASP.NET Core developer",
    "Pakistan",
  ],
  authors: [{ name: "Shaharyar Khan" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Shaharyar Khan",
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1030",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shaharyar Khan",
  jobTitle: "Full-Stack Developer",
  url: siteUrl,
  email: "mailto:imshaharyar.khan444@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Karachi",
    addressCountry: "PK",
  },
  alumniOf: "Iqra University",
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "ASP.NET Core",
    "MySQL",
    "Node.js",
  ],
  sameAs: [
    "https://linkedin.com/in/shaharyar-khan-28bba1403",
    "https://github.com/imshaharyarkhan444-ctrl",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-coral focus:px-5 focus:py-2"
        >
          Skip to content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        <Preloader />
        <Navbar />

        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
