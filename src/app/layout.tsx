import type { Metadata } from "next";
import { Google_Sans_Flex } from "next/font/google";
import "./globals.css";
import "./motion.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Chat from "@/components/chat";
import { profile } from "@/lib/content";

// Flex is the Google Sans cut with a width axis, which .tight and .wide rely on.
const googleSans = Google_Sans_Flex({
  subsets: ["latin"],
  axes: ["wdth"],
  fallback: ["system-ui", "sans-serif"],
  // Next has no metrics for this family, so it cannot size-match a fallback.
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.website),
  title: {
    default: "Alfonsus Jason Christian | Software Engineer",
    template: "%s | Jason Christian",
  },
  description:
    "Software engineer in Tangerang building full-stack applications and practical business systems with Next.js, React, Python, and Odoo.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Jason Christian",
    title: "Alfonsus Jason Christian | Software Engineer",
    description:
      "From complex to useful. Explore my work, experience, and approach to building software.",
    images: ["/aljasonch.png"],
  },
  icons: { icon: "/favicon.ico", apple: "/aljasonch.png" },
};

// Without a saved choice, CSS color-scheme follows the system on its own.
const themeScript = `try{var s=localStorage.getItem("theme");if(s==="light"||s==="dark")document.documentElement.dataset.theme=s}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={googleSans.className} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Chat />
      </body>
    </html>
  );
}
