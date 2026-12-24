import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "@/themes/themes.css";
import "@/themes/cinema.css";
import ThemeBackdrop from "@/themes/ThemeBackdrop";
import { DEFAULT_THEME, findTheme, themeBootScript } from "@/themes/themes";
import { ToastContainer } from "react-toastify";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTopButton from "@/../utils/ScrollToTopButton";
const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});
// Only comic themes use these, so they are not preloaded for everyone.
const display = localFont({
  src: "./fonts/BowlbyOne.woff2",
  variable: "--font-display",
  preload: false,
});
const lettering = localFont({
  src: "./fonts/ComicNeue-Bold.woff2",
  variable: "--font-lettering",
  weight: "700",
  preload: false,
});

const poster = localFont({
  src: "./fonts/SairaCondensed-ExtraBold.woff2",
  variable: "--font-poster",
  weight: "800",
  preload: false,
});

const title = "Divyansh Prakash Sharma | Senior Software Engineer, Frontend";
const description =
  "Frontend engineer with almost 6 years of experience in Angular, TypeScript and React. See selected work, experience and skills.";
const preview = {
  url: "/share-card.png",
  width: 1200,
  height: 630,
  alt: "Divyansh Prakash Sharma, Senior Software Engineer, Frontend",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://divyansh-portfolio-iota-livid.vercel.app"),
  title,
  description,
  keywords: [
    "Divyansh Prakash Sharma",
    "Senior Software Engineer",
    "Frontend Engineer",
    "Angular",
    "React",
    "TypeScript",
  ],
  authors: [{ name: "Divyansh Prakash Sharma" }],
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Divyansh Prakash Sharma",
    images: [preview],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [preview],
  },
  icons: { apple: "/Pwa-logos/new-icons/apple-icon-180.png" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      data-universe={findTheme(DEFAULT_THEME)?.universe}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${display.variable} ${lettering.variable} ${poster.variable} antialiased`}
      >
        <ThemeBackdrop />
        <Navbar />
        <main className="text-white">{children}</main>
        <ScrollToTopButton />
        <Footer />
        <ToastContainer position="bottom-left" theme="dark" />
      </body>
    </html>
  );
}
