"use client";

import Link from "next/link";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroBillboardTestimonial from "@/components/sections/hero/HeroBillboardTestimonial";
import MetricCardSeven from "@/components/sections/metrics/MetricCardSeven";
import BlogCardThree from "@/components/sections/blog/BlogCardThree";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { Sparkles } from "lucide-react";

export default function CommunityPage() {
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

      <div id="community-hero" data-section="community-hero">
        <HeroBillboardTestimonial
          title="Connect with Anime Fans Worldwide"
          description="Join millions of passionate anime enthusiasts sharing their love for premium entertainment. Discuss favorite series, discover new recommendations, and build meaningful connections with the global anime community on AnimeCore."
          tag="👥 Global Community Hub"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background="grid"
          buttons={[
            { text: "Join Discussion", href: "/community" },
            { text: "Explore Profiles", href: "/profiles" },
          ]}
          buttonAnimation="slide-up"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/dramatic-anime-character-portrait-with-n-1773419313483-7f681b49.png"
          imageAlt="Community members connecting over anime"
          mediaAnimation="slide-up"
          testimonials={[
            {
              name: "Sakura Tanaka",
              handle: "@sakura_anime",
              testimonial: "The community features make AnimeCore feel like home. Found my favorite anime through recommendations!",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/cute-anime-character-avatar-portrait-in--1773419312512-19e50b5c.png?_wi=2",
              imageAlt: "Sakura's avatar",
            },
            {
              name: "Kenji Yamamoto",
              handle: "@kenji_fan",
              testimonial: "Best community interactions. Everyone is friendly and passionate about anime here.",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/cool-anime-boy-character-avatar-professi-1773419312816-c444ec4b.png?_wi=2",
              imageAlt: "Kenji's avatar",
            },
            {
              name: "Yuki Mizuki",
              handle: "@yuki_watches",
              testimonial: "Found lifelong anime friends through AnimeCore. This platform truly brings fans together!",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/professional-anime-character-avatar-for--1773419312673-bdd39084.png?_wi=2",
              imageAlt: "Yuki's avatar",
            },
            {
              name: "Hiroshi Sato",
              handle: "@hiroshi_otaku",
              testimonial: "Community events and watch parties are incredible. Feeling connected to anime fans everywhere.",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/happy-smiling-anime-character-avatar-fri-1773419316045-88273c9b.png?_wi=2",
              imageAlt: "Hiroshi's avatar",
            },
            {
              name: "Akira Nakamura",
              handle: "@akira_cinema",
              testimonial: "The discussion forums are active and moderated perfectly. Such a welcoming place!",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/passionate-anime-enthusiast-character-av-1773419313114-01032cbf.png?_wi=2",
              imageAlt: "Akira's avatar",
            },
            {
              name: "Emi Kobayashi",
              handle: "@emi_anime_fan",
              testimonial: "Premium community features unlock endless entertainment and meaningful connections.",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/diverse-anime-community-member-avatar-in-1773419313803-22b237b9.png?_wi=2",
              imageAlt: "Emi's avatar",
            },
          ]}
          testimonialRotationInterval={5000}
          className="relative overflow-hidden"
          containerClassName="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
          textBoxClassName="backdrop-blur-lg bg-blue-500/10 rounded-2xl p-8 border border-cyan-400/20"
          titleClassName="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent"
          descriptionClassName="text-lg text-blue-100/90"
          mediaWrapperClassName="rounded-2xl overflow-hidden border border-cyan-400/30 shadow-2xl shadow-cyan-500/20"
        />
      </div>

      <div id="community-metrics" data-section="community-metrics">
        <MetricCardSeven
          title="Our Thriving Community"
          description="Experience the vibrant energy of millions of anime fans united through AnimeCore. From casual viewers to dedicated enthusiasts, our community celebrates anime culture together."
          tag="📊 Active Community Stats"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="depth-3d"
          metrics={[
            {
              id: "metric-members",
              value: "5.2M+",
              title: "Active Members",
              items: [
                "Daily discussions",
                "Global audience",
                "Growing community",
              ],
            },
            {
              id: "metric-discussions",
              value: "1.8M+",
              title: "Monthly Discussions",
              items: [
                "Active threads",
                "Helpful moderators",
                "Safe environment",
              ],
            },
            {
              id: "metric-watchparty",
              value: "500+",
              title: "Weekly Watch Parties",
              items: [
                "Synchronized viewing",
                "Live chat events",
                "Community bonding",
              ],
            },
            {
              id: "metric-feedback",
              value: "98%",
              title: "Satisfaction Rate",
              items: [
                "Member reviews",
                "Quality interactions",
                "Supportive culture",
              ],
            },
          ]}
          className="relative"
          containerClassName="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
          textBoxClassName="backdrop-blur-lg bg-gradient-to-b from-green-600/20 to-transparent p-8 rounded-2xl border border-cyan-400/20 mb-12"
          textBoxTitleClassName="text-4xl font-extrabold text-cyan-300 mb-4"
          textBoxDescriptionClassName="text-lg text-blue-100/80"
          cardClassName="backdrop-blur-md bg-emerald-500/10 border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-500 rounded-xl p-6"
          valueClassName="text-5xl font-extrabold text-cyan-300 mb-2"
          metricTitleClassName="text-xl font-bold text-blue-100 mb-4"
          featureItemClassName="text-sm text-blue-100/70"
        />
      </div>

      <div id="community-stories" data-section="community-stories">
        <BlogCardThree
          title="Community Highlights & Stories"
          description="Discover inspiring stories from our community members, featured fan art, event recaps, and exclusive interviews with passionate anime enthusiasts around the world."
          tag="⭐ Featured Stories"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Read More Stories", href: "/stories" },
          ]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          blogs={[
            {
              id: "story-1",
              category: "Member Spotlight",
              title: "From Fan to Creator: Mika's Anime Art Journey",
              excerpt: "Meet Mika, a talented community artist whose anime fan art gained thousands of followers through AnimeCore's creative platform.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/anime-news-article-header-image-with-pro-1773419314041-752fafeb.png?_wi=3",
              imageAlt: "Community artist spotlight",
              authorName: "Community Team",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/cute-anime-character-avatar-portrait-in--1773419312512-19e50b5c.png",
              date: "Dec 21, 2024",
            },
            {
              id: "story-2",
              category: "Event Recap",
              title: "AnimeCore Global Watch Party: Record Participation",
              excerpt: "Over 200,000 fans watched together during our global anime premiere event, creating unforgettable moments and connections.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/breaking-anime-news-visual-with-eye-catc-1773419313823-cb0c0c10.png?_wi=3",
              imageAlt: "Global watch party success",
              authorName: "Events Team",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/cool-anime-boy-character-avatar-professi-1773419312816-c444ec4b.png",
              date: "Dec 20, 2024",
            },
            {
              id: "story-3",
              category: "Community News",
              title: "New Community Moderators Chosen: Meet The Team",
              excerpt: "Five dedicated community members have been selected as moderators for their exceptional contributions to fostering a positive environment.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/anime-success-story-news-image-with-cele-1773419314156-e88df940.png?_wi=3",
              imageAlt: "New moderators announcement",
              authorName: "Community Management",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/professional-anime-character-avatar-for--1773419312673-bdd39084.png",
              date: "Dec 19, 2024",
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