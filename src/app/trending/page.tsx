"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import FeatureCardTwentyFour from "@/components/sections/feature/FeatureCardTwentyFour";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import { Sparkles } from "lucide-react";

export default function TrendingPage() {
  const navItems = [
    { name: "Home", id: "home" },
    { name: "Trending", id: "trending" },
    { name: "Upcoming", id: "upcoming" },
    { name: "Categories", id: "categories" },
    { name: "Community", id: "community" },
  ];

  const footerColumns = [
    {
      title: "Product",
      items: [
        { label: "Features", href: "/features" },
        { label: "Pricing", href: "/pricing" },
        { label: "Categories", href: "/categories" },
        { label: "Download App", href: "/app" },
      ],
    },
    {
      title: "Community",
      items: [
        { label: "Forum", href: "/forum" },
        { label: "User Profiles", href: "/profiles" },
        { label: "Reviews", href: "/reviews" },
        { label: "Watchlist", href: "/watchlist" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "About Us", href: "/about" },
        { label: "Blog", href: "/blog" },
        { label: "Careers", href: "/careers" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      items: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
        { label: "Cookie Policy", href: "/cookies" },
        { label: "DMCA", href: "/dmca" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="text-shift"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="compact"
      sizing="largeSizeMediumTitles"
      background="grid"
      cardStyle="glass-elevated"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="AnimeCore"
          navItems={navItems}
          button={{
            text: "Watch Now",
            href: "/watch",
          }}
          className="bg-opacity-90 backdrop-blur-md border border-cyan-400/20"
        />
      </div>

      <div id="trending-full" data-section="trending-full">
        <ProductCardOne
          title="All Trending Anime"
          description="Explore the complete collection of trending anime series this week. Discover what's captivating audiences worldwide with our comprehensive trending catalog updated in real-time."
          tag="🔥 Trending This Week"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Back to Home",
              href: "/",
            },
          ]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="bento-grid"
          animationType="scale-rotate"
          products={[
            {
              id: "trending-1",
              name: "Celestial Knights",
              price: "Episode 12 of 24",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/trending-anime-poster-with-bold-characte-1773419313467-9e320ee2.png?_wi=2",
              imageAlt: "Celestial Knights - Trending anime",
            },
            {
              id: "trending-2",
              name: "Starlight Dreams",
              price: "Completed 26 Episodes",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/popular-anime-series-poster-featuring-be-1773419313374-2274cc9a.png?_wi=3",
              imageAlt: "Starlight Dreams - Romance anime series",
            },
            {
              id: "trending-3",
              name: "Shadow Resonance",
              price: "Episode 8 of 12",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/action-packed-anime-poster-with-intense--1773419313938-65ab8b7b.png?_wi=3",
              imageAlt: "Shadow Resonance - Action thriller anime",
            },
            {
              id: "trending-4",
              name: "Neon Genesis",
              price: "New Release Coming Soon",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/upcoming-anime-teaser-poster-with-myster-1773419313972-2a5038a0.png?_wi=4",
              imageAlt: "Neon Genesis - Upcoming anime",
            },
            {
              id: "trending-5",
              name: "Cosmic Rebellion",
              price: "Episode 5 of 13",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/new-anime-series-teaser-poster-with-intr-1773419313276-879056d4.png?_wi=3",
              imageAlt: "Cosmic Rebellion - Sci-fi anime",
            },
            {
              id: "trending-6",
              name: "Eternal Echoes",
              price: "Episode 15 of 24",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/anime-season-premiere-poster-with-dynami-1773419314384-3557f72d.png?_wi=2",
              imageAlt: "Eternal Echoes - Fantasy anime series",
            },
          ]}
          className="relative"
          containerClassName="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
          cardClassName="group relative overflow-hidden rounded-xl backdrop-blur-md bg-blue-500/10 border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-500"
          textBoxClassName="backdrop-blur-lg bg-gradient-to-b from-blue-600/20 to-transparent p-8"
          textBoxTitleClassName="text-4xl font-extrabold text-cyan-300 mb-4"
          textBoxDescriptionClassName="text-lg text-blue-100/80 mb-6"
          imageClassName="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div id="trending-insights" data-section="trending-insights">
        <FeatureCardTwentyFour
          title="Why These Shows Are Trending"
          description="Understand what makes these anime series so popular. From compelling narratives to stunning animation, discover the elements that captivate millions of viewers globally."
          tag="📊 Trending Analysis"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Read Reviews",
              href: "/reviews",
            },
          ]}
          buttonAnimation="slide-up"
          textboxLayout="split"
          useInvertedBackground={false}
          animationType="blur-reveal"
          features={[
            {
              id: "insight-1",
              title: "Exceptional Animation Quality",
              author: "Visual Excellence",
              description: "Studios pushing boundaries with frame-by-frame perfection and cutting-edge CGI integration, creating breathtaking visual experiences.",
              tags: ["Animation", "Visual", "Quality"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/trending-anime-poster-with-bold-characte-1773419313467-9e320ee2.png?_wi=3",
            },
            {
              id: "insight-2",
              title: "Compelling Storytelling",
              author: "Narrative Depth",
              description: "Engaging plots that evolve throughout the season, featuring complex character development and unexpected plot twists that keep audiences invested.",
              tags: ["Story", "Characters", "Drama"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/popular-anime-series-poster-featuring-be-1773419313374-2274cc9a.png?_wi=4",
            },
            {
              id: "insight-3",
              title: "Outstanding Soundtracks",
              author: "Audio Excellence",
              description: "Memorable opening and ending themes, epic orchestral scores, and immersive sound design that elevates every scene's emotional impact.",
              tags: ["Audio", "Music", "Sound"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/action-packed-anime-poster-with-intense--1773419313938-65ab8b7b.png?_wi=4",
            },
          ]}
          className="relative"
          containerClassName="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
          textBoxClassName="backdrop-blur-lg bg-gradient-to-b from-indigo-600/20 to-transparent p-8 rounded-2xl border border-cyan-400/20"
          textBoxTitleClassName="text-4xl font-extrabold text-cyan-300 mb-4"
          textBoxDescriptionClassName="text-lg text-blue-100/80 mb-6"
          cardClassName="group relative overflow-hidden rounded-xl backdrop-blur-md bg-blue-500/10 border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-500"
          cardTitleClassName="text-xl font-bold text-cyan-300 mb-1"
          authorClassName="text-xs text-blue-300/70 mb-2"
          cardDescriptionClassName="text-sm text-blue-100/70"
          tagsContainerClassName="flex flex-wrap gap-2 mt-4"
          tagClassName="text-xs px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={footerColumns}
          bottomLeftText="© 2025 AnimeCore. All rights reserved."
          bottomRightText="Crafted with ❤️ for anime enthusiasts worldwide"
          className="relative backdrop-blur-lg bg-gradient-to-b from-blue-900/20 to-transparent border-t border-cyan-400/20"
          containerClassName="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
          columnsClassName="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
          columnTitleClassName="text-lg font-bold text-cyan-300 mb-4"
          columnItemClassName="text-blue-100/70 hover:text-cyan-300 transition-colors duration-300"
          dividerClassName="border-t border-cyan-400/20 my-8"
          bottomContainerClassName="flex flex-col md:flex-row justify-between items-center"
          bottomLeftTextClassName="text-blue-100/60 text-sm"
          bottomRightTextClassName="text-blue-100/60 text-sm"
        />
      </div>
    </ThemeProvider>
  );
}