"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroBillboardTestimonial from "@/components/sections/hero/HeroBillboardTestimonial";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import BlogCardThree from "@/components/sections/blog/BlogCardThree";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import { Sparkles } from "lucide-react";

export default function UpcomingPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Trending", id: "/trending" },
    { name: "Upcoming", id: "/upcoming" },
    { name: "Community", id: "/community" },
  ];

  const footerColumns = [
    {
      title: "Product",      items: [
        { label: "Features", href: "/features" },
        { label: "Pricing", href: "/pricing" },
        { label: "Categories", href: "/categories" },
        { label: "Download App", href: "/app" },
      ],
    },
    {
      title: "Community",      items: [
        { label: "Forum", href: "/forum" },
        { label: "User Profiles", href: "/profiles" },
        { label: "Reviews", href: "/reviews" },
        { label: "Watchlist", href: "/watchlist" },
      ],
    },
    {
      title: "Company",      items: [
        { label: "About Us", href: "/about" },
        { label: "Blog", href: "/blog" },
        { label: "Careers", href: "/careers" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Legal",      items: [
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

      <div id="upcoming-hero" data-section="upcoming-hero">
        <HeroBillboardTestimonial
          title="Upcoming Anime Releases"
          description="Discover what's coming next in the anime world. Stay ahead with our comprehensive upcoming releases calendar featuring the most anticipated new series and seasons launching soon on AnimeCore."
          tag="📅 Coming Soon"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{
            variant: "animated-grid"}}
          buttons={[
            { text: "Set Notifications", href: "/notifications" },
            { text: "View All", href: "/upcoming" },
          ]}
          buttonAnimation="slide-up"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/upcoming-anime-teaser-poster-with-myster-1773419313972-2a5038a0.png?_wi=1"
          imageAlt="Upcoming anime teaser with mystery elements"
          mediaAnimation="slide-up"
          testimonials={[
            {
              name: "Sakura Tanaka",              handle: "@sakura_anime",              testimonial: "AnimeCore's release calendar keeps me updated on all upcoming shows. Never miss a premiere!",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/cute-anime-character-avatar-portrait-in--1773419312512-19e50b5c.png",              imageAlt: "Sakura's avatar"},
            {
              name: "Kenji Yamamoto",              handle: "@kenji_fan",              testimonial: "Notifications for upcoming releases are a lifesaver. Never missed an episode since!",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/cool-anime-boy-character-avatar-professi-1773419312816-c444ec4b.png",              imageAlt: "Kenji's avatar"},
            {
              name: "Yuki Mizuki",              handle: "@yuki_watches",              testimonial: "The anticipation features are incredible. Building hype for new series is so fun here!",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/professional-anime-character-avatar-for--1773419312673-bdd39084.png",              imageAlt: "Yuki's avatar"},
            {
              name: "Hiroshi Sato",              handle: "@hiroshi_otaku",              testimonial: "Always know what's dropping next. Perfect way to plan my anime watching schedule!",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/happy-smiling-anime-character-avatar-fri-1773419316045-88273c9b.png",              imageAlt: "Hiroshi's avatar"},
            {
              name: "Akira Nakamura",              handle: "@akira_cinema",              testimonial: "Upcoming section is my go-to for planning weekend anime marathons!",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/passionate-anime-enthusiast-character-av-1773419313114-01032cbf.png",              imageAlt: "Akira's avatar"},
            {
              name: "Emi Kobayashi",              handle: "@emi_anime_fan",              testimonial: "Premium features show all upcoming releases with detailed info. Simply amazing!",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/diverse-anime-community-member-avatar-in-1773419313803-22b237b9.png",              imageAlt: "Emi's avatar"},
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

      <div id="new-releases" data-section="new-releases">
        <ProductCardOne
          title="This Month's Releases"
          description="Fresh anime dropping this month with new episodes, series premieres, and exclusive content updates. Check back daily for new announcements!"
          tag="🎉 January 2025"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Notify Me", href: "/notifications" },
          ]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="blur-reveal"
          products={[
            {
              id: "release-1",              name: "Cosmic Rebellion",              price: "Releases Jan 15",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/upcoming-anime-teaser-poster-with-myster-1773419313972-2a5038a0.png?_wi=2",              imageAlt: "Cosmic Rebellion - Upcoming anime"},
            {
              id: "release-2",              name: "Azure Fantasy",              price: "Releases Jan 22",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/new-anime-series-teaser-poster-with-intr-1773419313276-879056d4.png",              imageAlt: "Azure Fantasy - Fantasy anime series"},
            {
              id: "release-3",              name: "Quantum Nexus",              price: "Releases Feb 1",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/anime-season-premiere-poster-with-dynami-1773419314384-3557f72d.png",              imageAlt: "Quantum Nexus - Sci-fi anime release"},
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
          title="Upcoming News & Announcements"
          description="Get the latest announcements about upcoming anime releases, studio news, production updates, and exclusive previews of what's coming to AnimeCore."
          tag="📢 News"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Read More", href: "/news" },
          ]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          blogs={[
            {
              id: "news-1",              category: "Release Announcement",              title: "Three Major Studio Collaborations Announced for Q1 2025",              excerpt: "Top animation studios confirm exciting new collaborations bringing unprecedented production values to upcoming anime series.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/anime-news-article-header-image-with-pro-1773419314041-752fafeb.png",              imageAlt: "Studio collaboration announcement",              authorName: "Anime Times Editorial",              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/cute-anime-character-avatar-portrait-in--1773419312512-19e50b5c.png",              date: "Dec 28, 2024"},
            {
              id: "news-2",              category: "Production Update",              title: "Next-Gen Animation Techniques to Debut in Upcoming Releases",              excerpt: "Revolutionary animation technology makes its debut in highly anticipated series starting January 2025.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/breaking-anime-news-visual-with-eye-catc-1773419313823-cb0c0c10.png",              imageAlt: "Animation technology update",              authorName: "Streaming Analytics Hub",              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/cool-anime-boy-character-avatar-professi-1773419312816-c444ec4b.png",              date: "Dec 27, 2024"},
            {
              id: "news-3",              category: "Preview",              title: "Exclusive First Look: Character Designs for Winter Season",              excerpt: "AnimeCore gets exclusive early access to stunning character designs from five upcoming winter anime premieres.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/anime-success-story-news-image-with-cele-1773419314156-e88df940.png",              imageAlt: "Exclusive character design preview",              authorName: "Digital Entertainment News",              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/professional-anime-character-avatar-for--1773419312673-bdd39084.png",              date: "Dec 26, 2024"},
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