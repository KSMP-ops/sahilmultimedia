import type { Metadata } from "next";
import { Inter, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["italic", "normal"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SAHIL Multimedia — Admin Studio",
  description:
    "Standalone backend portal for managing SAHIL Multimedia blog posts, creatives, projects, and enquiries.",
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: [{ url: "/images/sahil-favicon.png", type: "image/png" }],
    apple: [{ url: "/images/sahil-favicon.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${playfairDisplay.variable}`}
    >
      <body>
        <header className="portal-header">
          <div className="portal-header-inner">
            <div className="portal-brand">
              <Image
                src="/images/sahil-logo-full-v2.png"
                alt="SAHIL Multimedia"
                width={136}
                height={54}
                className="portal-logo"
                priority
              />
              <span className="portal-pill">Admin Studio</span>
            </div>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
