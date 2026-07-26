import { Inter, Outfit } from "next/font/google";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: "Eryk Szymanski — Software Engineer",
    template: "%s | Eryk Szymanski",
  },
  description:
    "The interactive macOS-inspired portfolio of Eryk Szymanski, a software engineer working across product design, frontend, backend, mobile and cloud.",
  applicationName: "Eryk Szymanski Portfolio",
  authors: [{ name: "Eryk Szymanski" }],
  creator: "Eryk Szymanski",
  category: "technology",
  keywords: [
    "Eryk Szymanski",
    "software engineer",
    "full-stack developer",
    "frontend engineer",
    "UX/UI",
    "portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: "Eryk Szymanski Portfolio",
    title: "Eryk Szymanski — Software Engineer",
    description:
      "An interactive macOS-inspired portfolio featuring product, engineering and design work.",
    images: [
      {
        url: "/assets/wallpaper.png",
        width: 1672,
        height: 941,
        alt: "Eryk Szymanski's macOS-inspired portfolio desktop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eryk Szymanski — Software Engineer",
    description:
      "An interactive macOS-inspired portfolio featuring product, engineering and design work.",
    images: ["/assets/wallpaper.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#11131a",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
