import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";

const halant = Halant({
  variable: "--font-halant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AnimeCore - Premium Anime Streaming Platform",
  description: "Stream thousands of anime with stunning 4K quality, smooth animations, and immersive cinematic UI. Join millions of anime fans worldwide.",
  keywords: "anime streaming, watch anime, anime platform, 4K anime, anime series, manga, Japanese animation",
  metadataBase: new URL("https://animecore.app"),
  alternates: {
    canonical: "https://animecore.app",
  },
  openGraph: {
    title: "AnimeCore - Premium Anime Streaming",
    description: "Experience premium anime streaming with cinematic UI and smooth performance.",
    siteName: "AnimeCore",
    type: "website",
    url: "https://animecore.app",
    images: [
      {
        url: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/ultra-cinematic-anime-hero-banner-with-g-1773419313894-9045bfb9.png",
        alt: "AnimeCore Premium Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AnimeCore - Premium Anime Streaming",
    description: "Stream thousands of anime with stunning quality and immersive design.",
    images: [
      "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/ultra-cinematic-anime-hero-banner-with-g-1773419313894-9045bfb9.png",
    ],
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
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body
          className={`${halant.variable} ${inter.variable} ${montserrat.variable} antialiased`}
        >
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
          }}
        />
        </body>
      </ServiceWrapper>
    </html>
  );
}