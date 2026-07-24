import type { LucideIcon } from "lucide-react";
import {
  Palette,
  Clapperboard,
  Globe,
  Smartphone,
  Cpu,
  Megaphone,
} from "lucide-react";

export type ServiceCategory = {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  items: string[];
  whoItsFor: string;
  whyItMatters: string;
  outcomes: string[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "design",
    title: "Design",
    description:
      "Identity systems and visual assets that make a brand instantly recognizable.",
    icon: Palette,
    items: [
      "Logo Design",
      "Brand Identity",
      "Graphic Design",
      "Social Media Designs",
      "Marketing Creatives",
      "Banner Design",
      "Poster Design",
      "Packaging Design",
    ],
    whoItsFor:
      "Founders launching something new, or businesses whose visual identity no longer matches how good the product actually is.",
    whyItMatters:
      "People decide whether to trust a business within seconds, often before reading a word — and inconsistent, dated visuals quietly undercut everything else you're doing right.",
    outcomes: [
      "A cohesive identity system you can apply consistently, not a one-off logo file",
      "Assets ready for web, social, and print without re-designing each time",
      "A visual language that matches the quality of what you're actually offering",
    ],
  },
  {
    slug: "video",
    title: "Video",
    description:
      "Motion content engineered to hold attention and drive action.",
    icon: Clapperboard,
    items: [
      "Video Editing",
      "Advertisement Videos",
      "Promotional Videos",
      "Corporate Videos",
      "Motion Graphics",
      "Reels Editing",
      "YouTube Editing",
    ],
    whoItsFor:
      "Brands that need content for ads, social, or a website but don't have an in-house editor.",
    whyItMatters:
      "Video holds attention longer than static content and, when it's paced and cut well, does more to explain a product than a page of copy.",
    outcomes: [
      "Edited content ready to publish across the platforms you actually use",
      "Consistent pacing and style so your content feels like one brand, not a patchwork",
      "Faster turnaround than briefing a new freelancer for every video",
    ],
  },
  {
    slug: "web-development",
    title: "Website Development",
    description:
      "Fast, scalable web platforms — from landing pages to full applications.",
    icon: Globe,
    items: [
      "Landing Pages",
      "Portfolio Websites",
      "Business Websites",
      "Startup Websites",
      "Corporate Websites",
      "CMS Websites",
      "CRM Systems",
      "SaaS Platforms",
      "E-Commerce Stores",
      "Booking Systems",
      "Dashboards",
      "Admin Panels",
      "Custom Web Applications",
    ],
    whoItsFor:
      "Businesses that need a site or web app that actually converts, not a template with their logo dropped in.",
    whyItMatters:
      "Your website is usually the first real interaction someone has with your business — slow, generic, or confusing sites lose people before they ever reach your offer.",
    outcomes: [
      "A fast, responsive site built on modern architecture, not a page-builder plugin stack",
      "Clear conversion paths — visitors know what to do next on every page",
      "A codebase you actually own and can hand to another developer later",
    ],
  },
  {
    slug: "mobile-apps",
    title: "Mobile Apps",
    description: "Native-feeling apps across every major platform.",
    icon: Smartphone,
    items: [
      "Android Apps",
      "iOS Apps",
      "Cross Platform Apps",
      "Flutter Apps",
      "React Native Apps",
    ],
    whoItsFor:
      "Products where a website isn't enough — booking, community, or tools people need on the go.",
    whyItMatters:
      "A slow or clunky app gets deleted within days; the bar for \"feels native\" is high, and most cross-platform apps don't clear it.",
    outcomes: [
      "An app that feels native on both iOS and Android, not a wrapped webpage",
      "A build pipeline set up for App Store / Play Store submission from day one",
      "Architecture that can take on new features without a rewrite",
    ],
  },
  {
    slug: "software",
    title: "Software Development",
    description:
      "Business-critical systems built for reliability and scale.",
    icon: Cpu,
    items: [
      "Billing Software",
      "ERP Systems",
      "CRM Solutions",
      "SaaS Products",
      "Inventory Management",
      "POS Systems",
      "Business Automation",
    ],
    whoItsFor:
      "Businesses running critical processes on spreadsheets, outdated software, or systems that don't talk to each other.",
    whyItMatters:
      "The tools that run your business behind the scenes matter as much as the ones customers see — slow internal systems cost real time and real money every week.",
    outcomes: [
      "Software built around how your business actually operates, not a generic template",
      "Fewer manual workarounds and less time lost to broken processes",
      "A system that's documented and maintainable, not a black box only one person understands",
    ],
  },
  {
    slug: "marketing",
    title: "Marketing",
    description: "Content and positioning that compounds over time.",
    icon: Megaphone,
    items: [
      "Content Creation",
      "Copywriting",
      "Voice Over",
      "Thumbnail Design",
      "Social Media Management",
      "Digital Branding",
    ],
    whoItsFor:
      "Businesses with a good product that isn't getting the attention it deserves.",
    whyItMatters:
      "A great product with unclear positioning and inconsistent content loses to a mediocre one that's marketed with discipline.",
    outcomes: [
      "Messaging that says clearly what you do and who it's for",
      "A consistent content cadence instead of sporadic, one-off posts",
      "Marketing assets that match the brand identity, not a mismatched patchwork",
    ],
  },
];
