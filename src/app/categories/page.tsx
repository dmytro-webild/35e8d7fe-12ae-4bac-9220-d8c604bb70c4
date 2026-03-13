"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import FeatureCardTwentyFour from "@/components/sections/feature/FeatureCardTwentyFour";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import FaqSplitText from "@/components/sections/faq/FaqSplitText";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import { Sparkles } from "lucide-react";

export default function CategoriesPage() {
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

      <div id="anime-categories" data-section="anime-categories">
        <FeatureCardTwentyFour
          title="Browse by Category"
          description="Explore thousands of anime across multiple genres. Find your next favorite show with our intelligent category system. Each category features curated collections, trending titles, and personalized recommendations."
          tag="📂 Organized Library"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Explore All Categories",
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
              description: "Epic battles, thrilling combat, and breathtaking adventures that keep you on the edge of your seat. Perfect for adrenaline junkies.",
              tags: ["Fighting", "Adventure", "Intense"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/action-packed-anime-poster-with-intense--1773419313938-65ab8b7b.png?_wi=5",
              imageAlt: "Action & Adventure anime",
            },
            {
              id: "cat-romance",
              title: "Romance & Drama",
              author: "Heartfelt emotions",
              description: "Beautiful love stories and emotional journeys that touch the heart and leave lasting impressions. For those who believe in love.",
              tags: ["Love", "Drama", "Emotions"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/popular-anime-series-poster-featuring-be-1773419313374-2274cc9a.png?_wi=5",
              imageAlt: "Romance & Drama anime",
            },
            {
              id: "cat-scifi",
              title: "Sci-Fi & Cyberpunk",
              author: "Futuristic visions",
              description: "Dystopian futures, advanced technology, and mind-bending concepts that expand imagination. Explore worlds beyond reality.",
              tags: ["Tech", "Future", "Innovation"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/upcoming-anime-teaser-poster-with-myster-1773419313972-2a5038a0.png?_wi=6",
              imageAlt: "Sci-Fi & Cyberpunk anime",
            },
            {
              id: "cat-fantasy",
              title: "Fantasy & Magic",
              author: "Magical worlds",
              description: "Enchanted realms, mystical powers, and epic quests in worlds beyond imagination. Enter dimensions of pure fantasy.",
              tags: ["Magic", "Fantasy", "Quest"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/new-anime-series-teaser-poster-with-intr-1773419313276-879056d4.png?_wi=5",
              imageAlt: "Fantasy & Magic anime",
            },
            {
              id: "cat-thriller",
              title: "Thriller & Mystery",
              author: "Suspenseful narratives",
              description: "Mind-bending mysteries, psychological twists, and suspenseful plots that keep you guessing until the very end.",
              tags: ["Mystery", "Suspense", "Psychological"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/anime-season-premiere-poster-with-dynami-1773419314384-3557f72d.png?_wi=4",
              imageAlt: "Thriller & Mystery anime",
            },
            {
              id: "cat-comedy",
              title: "Comedy & Slice of Life",
              author: "Lighthearted fun",
              description: "Hilarious moments, everyday adventures, and feel-good stories that bring smiles and laughter to your day.",
              tags: ["Humor", "Comedy", "Lighthearted"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AtkMMsHdw0e6wDxpSYOYOFUtLd/trending-anime-poster-with-bold-characte-1773419313467-9e320ee2.png?_wi=4",
              imageAlt: "Comedy & Slice of Life anime",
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

      <div id="category-partners" data-section="category-partners">
        <SocialProofOne
          title="Featured Studio Partners"
          description="We showcase content from the world's leading animation studios. Each category is powered by studios committed to delivering exceptional anime experiences."
          tag="🤝 Studio Excellence"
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

      <div id="categories-faq" data-section="categories-faq">
        <FaqSplitText
          sideTitle="Categories Questions"
          sideDescription="Learn more about how our anime categories work, how to filter and search, and how to personalize your browsing experience."
          buttons={[
            {
              text: "Browse All Categories",
              href: "/categories",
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
              id: "faq-cat-1",
              title: "Can I browse multiple categories at once?",
              content: "Yes! You can apply multiple category filters simultaneously. This helps you discover anime that blend genres, like 'Sci-Fi Romance' or 'Action Comedy'.",
            },
            {
              id: "faq-cat-2",
              title: "How are categories organized?",
              content: "Our categories are organized by genre (Action, Romance, etc.) and also by content type (TV Series, Movies, OVAs). You can mix and match filters for precise browsing.",
            },
            {
              id: "faq-cat-3",
              title: "Can I create custom categories or collections?",
              content: "Absolutely! Premium members can create custom collections and organize anime by any theme they prefer. Save your personalized categories for quick access.",
            },
            {
              id: "faq-cat-4",
              title: "Are new categories added regularly?",
              content: "We regularly introduce new categories based on emerging trends and user feedback. Trending tags become categories when they reach critical mass.",
            },
            {
              id: "faq-cat-5",
              title: "How do recommendations work within categories?",
              content: "Our AI analyzes your watch history and ratings to recommend anime within selected categories. The more you watch, the better the recommendations become.",
            },
            {
              id: "faq-cat-6",
              title: "Can I sort by quality, rating, or release date?",
              content: "Yes, every category page offers multiple sorting options: IMDb rating, user rating, newest releases, trending this week, and alphabetical order.",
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