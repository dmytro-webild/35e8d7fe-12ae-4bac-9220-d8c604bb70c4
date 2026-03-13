"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import BlogCardThree from "@/components/sections/blog/BlogCardThree";
import FaqSplitText from "@/components/sections/faq/FaqSplitText";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import { Sparkles } from "lucide-react";

export default function UpcomingPage() {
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
          button={{ text: "Watch Now", href: "/watch" }}
          className="bg-opacity-90 backdrop-blur-md border border-cyan-400/20"
        />
      </div>

      <div id="upcoming-releases" data-section="upcoming-releases">
        <ProductCardOne
          title="Upcoming Releases"
          description="Mark your calendars for the most anticipated anime releases. Get notified when new episodes and series premiere on AnimeCore."
          tag="📅 Coming Soon"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Set Notifications",
              href: "/upcoming",
            },
          ]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="blur-reveal"
          products={[
            {
              id: "upcoming-1",
              name: "Cosmic Rebellion",
              price: "Releases Jan 15, 2025",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/upcoming-anime-teaser-poster-with-myster-1773419313972-2a5038a0.png?_wi=5",
              imageAlt: "Cosmic Rebellion - Upcoming anime",
            },
            {
              id: "upcoming-2",
              name: "Azure Fantasy",
              price: "Releases Jan 22, 2025",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/new-anime-series-teaser-poster-with-intr-1773419313276-879056d4.png?_wi=4",
              imageAlt: "Azure Fantasy - Fantasy anime series",
            },
            {
              id: "upcoming-3",
              name: "Quantum Nexus",
              price: "Releases Feb 1, 2025",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/anime-season-premiere-poster-with-dynami-1773419314384-3557f72d.png?_wi=3",
              imageAlt: "Quantum Nexus - Sci-fi anime release",
            },
          ]}
          className="relative"
          containerClassName="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
          cardClassName="group relative overflow-hidden rounded-xl backdrop-blur-md bg-purple-500/10 border border-blue-400/20 hover:border-blue-400/50 transition-all duration-500"
          textBoxClassName="backdrop-blur-lg bg-gradient-to-b from-purple-600/20 to-transparent p-6"
          textBoxTitleClassName="text-2xl font-bold text-blue-300 mb-2"
          textBoxDescriptionClassName="text-sm text-blue-100/70"
        />
      </div>

      <div id="upcoming-news" data-section="upcoming-news">
        <BlogCardThree
          title="What's Coming Next"
          description="Latest announcements about upcoming anime releases, special events, and studio collaborations you won't want to miss."
          tag="📰 Announcements"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "See All News",
              href: "/news",
            },
          ]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          blogs={[
            {
              id: "upcoming-news-1",
              category: "Release Schedule",
              title: "January 2025 Anime Premiere Lineup Revealed",
              excerpt: "Discover 15 brand new anime series set to premiere this January with exclusive previews and premiere date countdowns.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/anime-news-article-header-image-with-pro-1773419314041-752fafeb.png?_wi=2",
              imageAlt: "January anime releases",
              authorName: "AnimeCore Updates",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/cute-anime-character-avatar-portrait-in--1773419312512-19e50b5c.png",
              date: "Dec 25, 2024",
            },
            {
              id: "upcoming-news-2",
              category: "Studio Announcement",
              title: "Legendary Studio Announces Multi-Season Commitment",
              excerpt: "Top-tier animation studio confirms 3-season deal for highly anticipated series with extended episode counts.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/breaking-anime-news-visual-with-eye-catc-1773419313823-cb0c0c10.png?_wi=2",
              imageAlt: "Studio multi-season deal",
              authorName: "Industry Insider Report",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/cool-anime-boy-character-avatar-professi-1773419312816-c444ec4b.png",
              date: "Dec 23, 2024",
            },
            {
              id: "upcoming-news-3",
              category: "Special Events",
              title: "Global Anime Festival 2025 Dates and Special Screenings",
              excerpt: "Mark your calendars for the world's largest anime celebration featuring premiere screenings, industry panels, and fan events.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/anime-success-story-news-image-with-cele-1773419314156-e88df940.png?_wi=2",
              imageAlt: "Anime festival announcement",
              authorName: "Festival Committee",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/professional-anime-character-avatar-for--1773419312673-bdd39084.png",
              date: "Dec 22, 2024",
            },
          ]}
          className="relative"
          containerClassName="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
          cardClassName="group relative overflow-hidden rounded-xl backdrop-blur-md bg-teal-500/10 border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-500 h-full"
          mediaClassName="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
          categoryTagClassName="inline-block px-3 py-1 bg-cyan-500/20 text-cyan-300 text-xs font-semibold rounded-full mb-2"
          cardTitleClassName="text-xl font-bold text-cyan-300 mb-2 line-clamp-2"
          excerptClassName="text-sm text-blue-100/70 line-clamp-2 mb-4"
          authorNameClassName="text-xs font-semibold text-blue-200"
        />
      </div>

      <div id="upcoming-faq" data-section="upcoming-faq">
        <FaqSplitText
          sideTitle="Upcoming Anime FAQ"
          sideDescription="Get answers to questions about release schedules, premiere dates, notification settings, and how to prepare for your favorite upcoming releases."
          buttons={[
            {
              text: "Contact Support",
              href: "/support",
            },
          ]}
          buttonAnimation="slide-up"
          textPosition="left"
          useInvertedBackground={false}
          animationType="smooth"
          faqsAnimation="slide-up"
          showCard={true}
          faqs={[
            {
              id: "faq-upcoming-1",
              title: "How do I get notifications for upcoming releases?",
              content: "Visit any anime's detail page and click 'Notify Me' to enable notifications. You'll receive alerts via email and in-app notifications when the release date arrives.",
            },
            {
              id: "faq-upcoming-2",
              title: "Can I add upcoming anime to my watchlist?",
              content: "Yes! You can add any upcoming anime to your personal watchlist from the detail page. Your watchlist syncs across all devices so you never miss a premiere.",
            },
            {
              id: "faq-upcoming-3",
              title: "When do new episode schedules get posted?",
              content: "Studios typically announce schedules 2-4 weeks in advance. We update our platform immediately upon official announcement with exact premiere times.",
            },
            {
              id: "faq-upcoming-4",
              title: "What's the difference between 'Coming Soon' and 'Pre-Release'?",
              content: "'Coming Soon' indicates anime in pre-production with estimated dates. 'Pre-Release' shows anime with confirmed premiere dates within 2 weeks.",
            },
            {
              id: "faq-upcoming-5",
              title: "Can I set multiple notifications for the same anime?",
              content: "Absolutely! Set notifications for premiere date, episode drops, and special events. Customize notification frequency to suit your preferences.",
            },
            {
              id: "faq-upcoming-6",
              title: "How early can I watch episodes after they premiere?",
              content: "Most anime premiere simultaneously worldwide on AnimeCore with multiple language options. Some simulcast series appear within minutes of their TV broadcast.",
            },
          ]}
          className="relative"
          containerClassName="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
          contentClassName="grid grid-cols-1 md:grid-cols-2 gap-12"
          textContainerClassName="backdrop-blur-lg bg-gradient-to-b from-blue-600/20 to-transparent p-8 rounded-2xl border border-cyan-400/20"
          sideTitleClassName="text-4xl font-extrabold text-cyan-300 mb-4"
          sideDescriptionClassName="text-lg text-blue-100/80 mb-6"
          buttonContainerClassName="flex gap-4"
          buttonClassName="px-6 py-3 bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 rounded-lg hover:bg-cyan-500/30 transition-all duration-300"
          accordionClassName="space-y-3"
          accordionTitleClassName="text-lg font-semibold text-cyan-300 cursor-pointer"
          accordionContentClassName="text-blue-100/80 pt-3"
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