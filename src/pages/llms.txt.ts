import type { APIRoute } from "astro";
import { projects } from "../data/projects";
import { siteContent } from "../i18n/content";

export const prerender = true;

const site = import.meta.env.SITE;

export const GET: APIRoute = () => new Response(`# Youssef Dhibi

> ${siteContent.en.description}

## English

- [Portfolio](${new URL(siteContent.en.homePath, site).href}): Profile, selected projects, skills, experience, education, client testimonials, and contact details.
- [All projects](${new URL(siteContent.en.projectsPath, site).href}): Complete catalog of ${projects.length} web, mobile, desktop, and CLI projects.

## Français

- [Portfolio en français](${new URL(siteContent.fr.homePath, site).href}): Profil, projets, compétences, expérience, formation, témoignages clients et coordonnées.
- [Tous les projets](${new URL(siteContent.fr.projectsPath, site).href}): Catalogue complet de ${projects.length} projets web, mobiles, de bureau et en ligne de commande.

## Extended content

- [Complete agent-readable content](${new URL("/llms-full.txt", site).href}): Combined English and French portfolio content.
`, { headers: { "Content-Type": "text/plain; charset=utf-8", "Content-Signal": "ai-train=yes, search=yes, ai-input=yes" } });
