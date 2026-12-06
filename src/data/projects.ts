/**
 * Projects Data - Single source of truth for all projects
 * Used by both the homepage preview and the full projects page
 */
import type { ImageMetadata } from 'astro';

// Import project images for Astro optimization
import invoxImage from '../assets/projects/invox.png';
import velocareImage from '../assets/projects/velocare.png';
import pdfImage from '../assets/projects/pdf.png';
import speedInsightImage from '../assets/projects/speed-insight.png';
import planGptImage from '../assets/projects/plan-gpt.png';
import apostropheImage from '../assets/projects/apostrophe.png';
import widgetAiImage from '../assets/projects/WIdgetAI.webp';
import chartAiImage from '../assets/projects/chart-ai.png';
import humidscanImage from '../assets/projects/humidscan.png';
import uptimeImage from '../assets/projects/uptime.png';
import productTrackerImage from '../assets/projects/product-tracker.webp';
import githubExtractorImage from '../assets/projects/github-extractor.png';
import sysMonitorImage from '../assets/projects/sys-monitor.png';
import quranlakeImage from '../assets/projects/quranlake.png';
import docscannerImage from '../assets/projects/docscanner.png';
import mkvPlayerImage from '../assets/projects/mkv-player-macos.png';
import urlxImage from '../assets/projects/urlx.png';
import ecommerceStoreImage from '../assets/projects/ecommerce-store.png';
import looksDoneImage from '../assets/projects/looks-done.webp';
import fitnessTrackerImage from '../assets/projects/fitness-tracker.webp';
import localChatImage from '../assets/projects/local-chat.webp';
import relayImage from '../assets/projects/relay.webp';
import theDailyGoodImage from '../assets/projects/the-daily-good.webp';

const site = import.meta.env.SITE;

export const projectCategoryGroups = {
    "Web Platform": "web",
    "Website": "web",
    "Website Template": "web",
    "Website Concept": "web",
    "Mobile App": "mobile",
    "Desktop App": "desktop",
    "macOS App": "desktop",
    "CLI Tool": "cli",
} as const;

export type ProjectGroup = (typeof projectCategoryGroups)[keyof typeof projectCategoryGroups];

export interface Project {
    title: string;
    description: string;
    category: keyof typeof projectCategoryGroups;
    image: ImageMetadata;
    imageAlt?: string;
    link?: string;
    slug?: string;
}

export const projects: Project[] = [
    {
        title: "LooksDone",
        description:
            "A website feedback tool that turns on-page comments into tasks with screenshots and browser details.",
        category: "Web Platform",
        image: looksDoneImage,
        imageAlt: "LooksDone landing page with its headline and website review demo.",
        link: "https://looksdone.app/",
        slug: "looks-done",
    },
    {
        title: "VeloCare AI",
        description:
            "AI-assisted bike checks, maintenance planning, and GPS ride tracking in one native app for iPhone and iPad.",
        category: "Mobile App",
        image: velocareImage,
        imageAlt: "VeloCare AI bike checks and a GPS ride map on two phones.",
        link: "https://ridekept.com/ai-bike-maintenance-app/",
        slug: "velocare-ai",
    },
    {
        title: "E-Commerce Store",
        description:
            "A multilingual e-commerce storefront with product search, category browsing, advanced filters, pagination, and shopping bag functionality.",
        category: "Web Platform",
        image: ecommerceStoreImage,
        imageAlt: "Clothing catalog with category filters and a grid of product photos.",
        link: "https://e-commerce.dhibi.tn/",
        slug: "ecommerce-store",
    },
    {
        title: "Invox",
        description:
            "Create and send professional invoices in seconds. Manage clients, items, and track payments with Invoice Maker.",
        category: "Mobile App",
        image: invoxImage,
        imageAlt: "Invox invoice preview and invoice list on two phones.",
        link: new URL("/invox/", site).href,
        slug: "invox",
    },
    {
        title: "URLX",
        description:
            "Free, focused URL tools for shortening links, generating QR codes, cleaning URLs, inspecting metadata, and converting webpages.",
        category: "Web Platform",
        image: urlxImage,
        imageAlt: "URLX tool directory with cards for link shortening, QR codes and URL cleanup.",
        link: "https://urlx.tn/",
        slug: "urlx",
    },
    {
        title: "Fitness Tracker",
        description:
            "Log reps, weights, and timed sets offline. Review workout history and personal bests without creating an account.",
        category: "Mobile App",
        image: fitnessTrackerImage,
        imageAlt: "Fitness Tracker progress screen alongside a chart of sample workout results.",
        link: "https://fitness-tracker.dhibi.tn/",
        slug: "fitness-tracker",
    },
    {
        title: "Product Tracker",
        description:
            "Track products, monitor stock levels, and review sales activity from a clean operational dashboard.",
        category: "Web Platform",
        image: productTrackerImage,
        imageAlt: "Product Tracker dashboard with stock figures and a sales chart.",
        link: "https://product-tracker.youssef.tn/",
        slug: "product-tracker",
    },
    {
        title: "Brasserie Restaurant",
        description:
            "Restaurant website for Apostrophe in Olsene, Belgium, showcasing fine dining, seasonal menus, and local ingredients.",
        category: "Website",
        image: apostropheImage,
        imageAlt: "Apostrophe restaurant homepage over a photo of the building and its terrace.",
        link: "https://hemelslekker.be/",
        slug: "brasserie-restaurant",
    },
    {
        title: "DocScanner",
        description:
            "Scan, enhance, and organize your documents in seconds with a fast and clean mobile scanning experience.",
        category: "Mobile App",
        image: docscannerImage,
        imageAlt: "DocScanner screens showing scanned documents and page thumbnails.",
        link: new URL("/DocScanner/", site).href,
        slug: "docscanner",
    },
    {
        title: "Chart AI",
        description:
            "AI-powered financial chart analysis for smarter, faster trading insights.",
        category: "Mobile App",
        image: chartAiImage,
        imageAlt: "Chart AI screens for chart upload and analysis of price levels.",
        link: new URL("/ChartAI/", site).href,
        slug: "chart-ai",
    },
    {
        title: "Relay",
        description:
            "An interactive landing page template for an automation product, with motion and a sample workflow walkthrough.",
        category: "Website Template",
        image: relayImage,
        imageAlt: "Relay landing page with its headline over a large red flower.",
        link: "https://relay-landing-page-template.dhibi-ywsf.workers.dev/",
        slug: "relay",
    },
    {
        title: "WidgetAI",
        description:
            "AI website widgets made simple. Control your assistant behavior, design, and placement with a single script tag.",
        category: "Web Platform",
        image: widgetAiImage,
        imageAlt: "WidgetAI homepage with a button to build a widget.",
        link: "https://widgetai.youssef.tn/",
        slug: "widget-ai",
    },
    {
        title: "The Daily Good",
        description:
            "An editorial newsletter website concept with a journal and a simulated email signup flow.",
        category: "Website Concept",
        image: theDailyGoodImage,
        imageAlt: "The Daily Good homepage with an editorial headline over a sunlit desk.",
        link: "https://newsletter.urlx.tn/",
        slug: "the-daily-good",
    },
    {
        title: "Quran Lake",
        description:
            "Discover accurate prayer times and stream Quran recitations with the Quran Lake app.",
        category: "Mobile App",
        image: quranlakeImage,
        imageAlt: "Quran Lake dashboard and daily prayer schedule on two phones.",
        link: new URL("/quranlake/", site).href,
        slug: "quran-lake",
    },
    {
        title: "HumidScan",
        description:
            "Smart assistant for detecting and preventing humidity. Uses AI to protect your home from mold and water damage.",
        category: "Mobile App",
        image: humidscanImage,
        imageAlt: "HumidScan home screen and a moisture report with a photo.",
        link: new URL("/HumidScan", site).href,
        slug: "humidscan",
    },
    {
        title: "PlanGPT",
        description:
            "Transform simple prompts into powerful, detailed instructions for AI. Access curated templates and enhance your AI workflow.",
        category: "Mobile App",
        image: planGptImage,
        imageAlt: "PlanGPT prompt editor and template library on two phones.",
        link: new URL("/plangpt/", site).href,
        slug: "plangpt",
    },
    {
        title: "PDF Tools",
        description:
            "Every tool you need to work with PDFs. Convert, compress, and edit your PDF files with ease. Fast, secure, and completely free.",
        category: "Web Platform",
        image: pdfImage,
        imageAlt: "PDF Tools directory with cards for conversion, compression and editing.",
        link: "https://pdf-tools.youssef.tn/",
        slug: "pdf-tools",
    },
    {
        title: "SpeedInsight Website",
        description:
            "Test your website’s speed and performance with detailed Core Web Vitals insights via Google PageSpeed API.",
        category: "Web Platform",
        image: speedInsightImage,
        imageAlt: "SpeedInsight homepage with a field for the website URL to test.",
        link: "https://speed-insight.youssef.tn/",
        slug: "speed-insight",
    },
    {
        title: "UPTIME",
        description:
            "Uptime Monitor - Real-time server status monitoring",
        category: "Web Platform",
        image: uptimeImage,
        imageAlt: "Uptime dashboard showing availability history for monitored services.",
        link: new URL("/uptime", site).href,
        slug: "uptime",
    },
    {
        title: "GitHub Stats Extractor",
        description:
            "Explore GitHub stats by username, with contribution graphs and repository insights.",
        category: "Web Platform",
        image: githubExtractorImage,
        imageAlt: "GitHub Stats Extractor homepage with a username field.",
        link: new URL("/git-hub-stats-extractor", site).href,
        slug: "github-stats-extractor",
    },
    {
        title: "MKV Player",
        description:
            "A focused, native macOS video player built with AppKit and libmpv, with hardware-accelerated playback for MKV and other common formats.",
        category: "macOS App",
        image: mkvPlayerImage,
        imageAlt: "MKV Player homepage with a preview of the macOS player window.",
        link: "https://youssefsz.github.io/mkv-player-macos/",
        slug: "mkv-player-macos",
    },
    {
        title: "Local Chat",
        description:
            "Share messages, links, and code with computers on the same local network. Available for macOS, Windows, and Linux.",
        category: "Desktop App",
        image: localChatImage,
        imageAlt: "Local Chat window with a list of rooms and a conversation containing a code snippet.",
        link: "https://local-chat.youssef.tn/",
        slug: "local-chat",
    },
    {
        title: "sys-monitor",
        description:
            "A fast, minimal terminal system monitor built with Rust. Real-time CPU, memory, and process monitoring with a clean, keyboard-driven interface.",
        category: "CLI Tool",
        image: sysMonitorImage,
        imageAlt: "sys-monitor homepage with a terminal installation command.",
        link: "https://sys-monitor.youssef.tn/",
        slug: "sys-monitor",
    },
];

// Maximum projects to show on homepage
export const MAX_HOMEPAGE_PROJECTS = 6;
