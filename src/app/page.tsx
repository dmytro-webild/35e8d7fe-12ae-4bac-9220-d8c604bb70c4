"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroBillboardTestimonial from "@/components/sections/hero/HeroBillboardTestimonial";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import BlogCardThree from "@/components/sections/blog/BlogCardThree";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import FeatureCardTwentyFour from "@/components/sections/feature/FeatureCardTwentyFour";
import MetricCardSeven from "@/components/sections/metrics/MetricCardSeven";
import FaqSplitText from "@/components/sections/faq/FaqSplitText";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import { Sparkles } from "lucide-react";

export default function HomePage() {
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

      <div id="hero" data-section="hero">
        <HeroBillboardTestimonial
          title="Experience Premium Anime Like Never Before"
          description="Stream thousands of anime titles with stunning 4K quality, smooth animations, and immersive cinematic experience. Join millions of anime enthusiasts worldwide."
          tag="🎬 Cinematic Platform"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{
            variant: "animated-grid",
          }}
          buttons={[
            {
              text: "Start Watching",
              href: "/watch",
            },
            {
              text: "Explore Library",
              href: "/trending",
            },
          ]}
          buttonAnimation="slide-up"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/ultra-cinematic-anime-hero-banner-with-g-1773419313894-9045bfb9.png"
          imageAlt="Cinematic anime hero banner with glowing neon effects"
          mediaAnimation="slide-up"
          testimonials={[
            {
              name: "Sakura Tanaka",
              handle: "@sakura_anime",
              testimonial: "The smoothest anime platform I've ever used. Crystal clear 4K streaming with zero buffering!",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/cute-anime-character-avatar-portrait-in--1773419312512-19e50b5c.png?_wi=1",
              imageAlt: "Sakura's avatar",
            },
            {
              name: "Kenji Yamamoto",
              handle: "@kenji_fan",
              testimonial: "AnimeCore's UI is absolutely stunning. The glow effects and animations are chef's kiss.",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/cool-anime-boy-character-avatar-professi-1773419312816-c444ec4b.png?_wi=1",
              imageAlt: "Kenji's avatar",
            },
            {
              name: "Yuki Mizuki",
              handle: "@yuki_watches",
              testimonial: "Best anime platform in 2024. Fantastic community features and never-ending content.",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/professional-anime-character-avatar-for--1773419312673-bdd39084.png?_wi=1",
              imageAlt: "Yuki's avatar",
            },
            {
              name: "Hiroshi Sato",
              handle: "@hiroshi_otaku",
              testimonial: "Finally found a platform that respects my time with fast loading and smart recommendations.",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/happy-smiling-anime-character-avatar-fri-1773419316045-88273c9b.png?_wi=1",
              imageAlt: "Hiroshi's avatar",
            },
            {
              name: "Akira Nakamura",
              handle: "@akira_cinema",
              testimonial: "The cinematic UI makes every anime look like a premium experience. Absolutely love it!",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/passionate-anime-enthusiast-character-av-1773419313114-01032cbf.png?_wi=1",
              imageAlt: "Akira's avatar",
            },
            {
              name: "Emi Kobayashi",
              handle: "@emi_anime_fan",
              testimonial: "Premium features, incredible performance, and the most beautiful anime platform design.",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/diverse-anime-community-member-avatar-in-1773419313803-22b237b9.png?_wi=1",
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

      <div id="trending-anime" data-section="trending-anime">
        <ProductCardOne
          title="Trending This Week"
          description="Discover the most popular anime series that everyone is watching right now. Updated hourly based on viewer engagement and community ratings."
          tag="🔥 Hot Right Now"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "View All Trending",
              href: "/trending",
            },
          ]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="four-items-2x2-equal-grid"
          animationType="scale-rotate"
          products={[
            {
              id: "trending-1",
              name: "Celestial Knights",
              price: "Episode 12 of 24",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/trending-anime-poster-with-bold-characte-1773419313467-9e320ee2.png?_wi=1",
              imageAlt: "Celestial Knights - Trending anime",
            },
            {
              id: "trending-2",
              name: "Starlight Dreams",
              price: "Completed 26 Episodes",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/popular-anime-series-poster-featuring-be-1773419313374-2274cc9a.png?_wi=1",
              imageAlt: "Starlight Dreams - Romance anime series",
            },
            {
              id: "trending-3",
              name: "Shadow Resonance",
              price: "Episode 8 of 12",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/action-packed-anime-poster-with-intense--1773419313938-65ab8b7b.png?_wi=1",
              imageAlt: "Shadow Resonance - Action thriller anime",
            },
            {
              id: "trending-4",
              name: "Neon Genesis",
              price: "New Release Coming Soon",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/upcoming-anime-teaser-poster-with-myster-1773419313972-2a5038a0.png?_wi=1",
              imageAlt: "Neon Genesis - Upcoming anime",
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
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/upcoming-anime-teaser-poster-with-myster-1773419313972-2a5038a0.png?_wi=2",
              imageAlt: "Cosmic Rebellion - Upcoming anime",
            },
            {
              id: "upcoming-2",
              name: "Azure Fantasy",
              price: "Releases Jan 22, 2025",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/new-anime-series-teaser-poster-with-intr-1773419313276-879056d4.png?_wi=1",
              imageAlt: "Azure Fantasy - Fantasy anime series",
            },
            {
              id: "upcoming-3",
              name: "Quantum Nexus",
              price: "Releases Feb 1, 2025",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/anime-season-premiere-poster-with-dynami-1773419314384-3557f72d.png?_wi=1",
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

      <div id="news-updates" data-section="news-updates">
        <BlogCardThree
          title="Anime News & Updates"
          description="Stay updated with the latest anime industry news, episode releases, studio announcements, and community highlights."
          tag="📰 Latest News"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Read All News",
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
              id: "news-1",
              category: "Industry News",
              title: "Revolutionary Anime Studio Collaborates on Mega Project",
              excerpt: "Top animation studios announce unprecedented collaboration bringing together legendary directors for an epic cinematic anime experience.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/anime-news-article-header-image-with-pro-1773419314041-752fafeb.png?_wi=1",
              imageAlt: "Studio collaboration announcement",
              authorName: "Anime Times Editorial",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/cute-anime-character-avatar-portrait-in--1773419312512-19e50b5c.png",
              date: "Dec 20, 2024",
            },
            {
              id: "news-2",
              category: "Episode Release",
              title: "Record-Breaking Episode 15 Shatters Viewership Records",
              excerpt: "The latest episode becomes the most-watched anime premiere in streaming history with millions tuning in simultaneously.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/breaking-anime-news-visual-with-eye-catc-1773419313823-cb0c0c10.png?_wi=1",
              imageAlt: "Record breaking episode",
              authorName: "Streaming Analytics Hub",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/cool-anime-boy-character-avatar-professi-1773419312816-c444ec4b.png",
              date: "Dec 19, 2024",
            },
            {
              id: "news-3",
              category: "Awards",
              title: "AnimeCore Platform Wins Best Streaming Experience Award",
              excerpt: "Premium anime platform recognized for exceptional UI design, smooth performance, and community engagement excellence.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/anime-success-story-news-image-with-cele-1773419314156-e88df940.png?_wi=1",
              imageAlt: "Platform awards recognition",
              authorName: "Digital Entertainment Awards",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/professional-anime-character-avatar-for--1773419312673-bdd39084.png",
              date: "Dec 18, 2024",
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

      <div id="studio-partners" data-section="studio-partners">
        <SocialProofOne
          title="Trusted by World-Class Studios"
          description="We partner with leading animation studios and production companies to bring you the highest quality anime content."
          tag="🤝 Official Partners"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          names={[
            "Studio Aurora",
            "Neon Productions",
            "Genesis Animation",
            "Celestial Arts",
            "Quantum Studios",
            "Eclipse Creative",
            "Infinix Entertainment",
            "Prism Works",
          ]}
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/professional-anime-studio-logo-design-cl-1773419312754-c07164b5.png",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/premium-anime-production-studio-logo-pro-1773419313048-0b971618.png",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/anime-streaming-platform-logo-design-pro-1773419314366-8a699052.png",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/premium-manga-and-anime-publisher-logo-p-1773419313133-bbfbbe8a.png",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/animation-studio-professional-logo-desig-1773419312522-a84ee898.png",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/anime-content-network-professional-logo--1773419312609-24a375b9.png",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/anime-production-partner-premium-logo-pr-1773419312692-e4bccc58.png",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/anime-festival-partner-and-sponsor-logo--1773419313867-05813e4f.png",
          ]}
          speed={50}
          showCard={true}
          className="relative"
          containerClassName="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
          textBoxClassName="backdrop-blur-lg bg-gradient-to-b from-blue-600/20 to-transparent p-8 rounded-2xl border border-cyan-400/20 mb-12"
          textBoxTitleClassName="text-4xl font-extrabold text-cyan-300 mb-4"
          textBoxDescriptionClassName="text-lg text-blue-100/80"
          logoItemClassName="mx-4"
          logoCardClassName="backdrop-blur-md bg-blue-500/10 rounded-lg p-4 border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300"
          logoImageClassName="h-16 w-auto opacity-80 hover:opacity-100 transition-opacity"
        />
      </div>

      <div id="anime-categories" data-section="anime-categories">
        <FeatureCardTwentyFour
          title="Browse by Category"
          description="Explore thousands of anime across multiple genres. Find your next favorite show with our intelligent category system."
          tag="📂 Organized Library"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Explore Categories",
              href: "/categories",
            },
          ]}
          buttonAnimation="slide-up"
          textboxLayout="split"
          useInvertedBackground={false}
          animationType="scale-rotate"
          features={[
            {
              id: "cat-action",
              title: "Action & Adventure",
              author: "High-octane excitement",
              description: "Epic battles, thrilling combat, and breathtaking adventures that keep you on the edge of your seat.",
              tags: ["Fighting", "Adventure", "Intense"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/action-packed-anime-poster-with-intense--1773419313938-65ab8b7b.png?_wi=2",
            },
            {
              id: "cat-romance",
              title: "Romance & Drama",
              author: "Heartfelt emotions",
              description: "Beautiful love stories and emotional journeys that touch the heart and leave lasting impressions.",
              tags: ["Love", "Drama", "Emotions"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/popular-anime-series-poster-featuring-be-1773419313374-2274cc9a.png?_wi=2",
            },
            {
              id: "cat-scifi",
              title: "Sci-Fi & Cyberpunk",
              author: "Futuristic visions",
              description: "Dystopian futures, advanced technology, and mind-bending concepts that expand imagination.",
              tags: ["Tech", "Future", "Innovation"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/upcoming-anime-teaser-poster-with-myster-1773419313972-2a5038a0.png?_wi=3",
            },
            {
              id: "cat-fantasy",
              title: "Fantasy & Magic",
              author: "Magical worlds",
              description: "Enchanted realms, mystical powers, and epic quests in worlds beyond imagination.",
              tags: ["Magic", "Fantasy", "Quest"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/new-anime-series-teaser-poster-with-intr-1773419313276-879056d4.png?_wi=2",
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

      <div id="community-metrics" data-section="community-metrics">
        <MetricCardSeven
          title="Join Our Community"
          description="Become part of a thriving community of millions of anime enthusiasts worldwide experiencing premium entertainment together."
          tag="👥 Global Community"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="depth-3d"
          metrics={[
            {
              id: "metric-users",
              value: "5.2M+",
              title: "Active Users",
              items: ["Streaming daily", "Worldwide audience", "Growing community"],
            },
            {
              id: "metric-anime",
              value: "8500+",
              title: "Anime Titles",
              items: ["Latest releases", "Classic favorites", "Exclusive content"],
            },
            {
              id: "metric-episodes",
              value: "250K+",
              title: "Episodes",
              items: ["HD & 4K quality", "Multiple languages", "Subtitled options"],
            },
            {
              id: "metric-satisfaction",
              value: "4.9/5",
              title: "User Rating",
              items: ["Premium experience", "Smooth performance", "Best platform"],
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

      <div id="faq-section" data-section="faq-section">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Find answers to common questions about AnimeCore, our features, pricing, and more. Can't find what you're looking for? Contact our support team."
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
              id: "faq-1",
              title: "How do I start watching anime?",
              content: "Simply sign up for a free account, choose your favorite anime from our extensive library, and start streaming instantly. No credit card required for the trial period.",
            },
            {
              id: "faq-2",
              title: "Is there a free trial available?",
              content: "Yes! We offer a 7-day free trial with full access to our entire anime library. Cancel anytime with no hidden charges or commitments.",
            },
            {
              id: "faq-3",
              title: "What streaming quality options are available?",
              content: "We support multiple quality options including 480p, 720p, 1080p, and premium 4K streaming. Quality depends on your internet speed and subscription tier.",
            },
            {
              id: "faq-4",
              title: "Can I download episodes to watch offline?",
              content: "Premium members can download up to 100 episodes per month to watch offline on mobile devices. Downloads expire after 48 hours.",
            },
            {
              id: "faq-5",
              title: "How often is new content added?",
              content: "We add new episodes and series daily. New releases are featured prominently on the homepage, and you can set notifications for your favorite shows.",
            },
            {
              id: "faq-6",
              title: "What payment methods do you accept?",
              content: "We accept all major credit cards, PayPal, Google Pay, Apple Pay, and various regional payment methods for your convenience.",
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