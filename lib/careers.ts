/**
 * Internships shown on /careers. The list comes from the shared FloLabs Strapi
 * CMS, filtered to the roles that fit FloStudios. Applying happens on the
 * FloLabs hub, which owns the application flow.
 */

export const INTERNSHIPS_API_URL =
  "https://strapi-production-7ecb.up.railway.app/api/internships?pagination[pageSize]=100";
export const INTERNSHIPS_HUB_URL = "https://www.flolabs.international/internships";

export type CareerRole = {
  slug: string;
  title: string;
  summary: string;
  location: string;
  duration: string | null;
};

/**
 * The roles this site shows, in display order. Also used as-is when the CMS
 * cannot be reached, so the page never renders empty.
 */
export const CAREERS_FALLBACK: CareerRole[] = [
  {
    slug: "podcast-production-intern-position",
    title: "Podcast Production Intern Position",
    summary:
      "Help record, edit and publish podcast episodes, from audio production to show notes and audience growth.",
    location: "Remote",
    duration: "3-6 months",
  },
  {
    slug: "content-marketing-intern",
    title: "Content Marketing Intern",
    summary:
      "Create, edit and manage content for websites, newsletters and social channels, and shape the stories behind our brands.",
    location: "Remote",
    duration: "3-6 months",
  },
  {
    slug: "social-media-intern",
    title: "Social Media Intern",
    summary:
      "Plan and produce social content with our marketing and design teams, and grow community around our AI-driven projects.",
    location: "Remote",
    duration: "3-6 months",
  },
  {
    slug: "journalism-pr-intern",
    title: "Journalism & PR Intern",
    summary:
      "Write stories, pitch media and build public visibility for our work in AI, robotics and emerging tech.",
    location: "Remote",
    duration: "3-6 months",
  },
  {
    slug: "digital-marketing-intern",
    title: "Digital Marketing Intern",
    summary:
      "Support SEO, online advertising and campaign analysis, and track what works across our digital channels.",
    location: "Remote",
    duration: "3-6 months",
  },
  {
    slug: "ui-ux-design-intern",
    title: "UI/UX Design Intern",
    summary:
      "Design wireframes and prototypes, run usability tests, and make our digital experiences easier to use.",
    location: "Remote",
    duration: "3-6 months",
  },
];

type StrapiInternship = {
  slug?: string;
  title?: string;
  location?: string | null;
  duration?: string | null;
  internship_status?: string | null;
  attributes?: StrapiInternship;
};

export function internshipUrl(slug: string): string {
  return `${INTERNSHIPS_HUB_URL}/${slug}`;
}

/**
 * Fetches internships server-side (the CMS sends no CORS headers), keeps only
 * this site's allowlist, and falls back to the bundled snapshot on any failure.
 * Summaries come from the snapshot because CMS descriptions are long-form.
 */
export async function getCareerRoles(): Promise<CareerRole[]> {
  try {
    const res = await fetch(INTERNSHIPS_API_URL, { next: { revalidate: 3600 } });
    if (!res.ok) return CAREERS_FALLBACK;
    const json = (await res.json()) as { data?: StrapiInternship[] };
    const items = (json.data ?? []).map((item) => item.attributes ?? item);
    const bySlug = new Map(items.filter((i) => i.slug).map((i) => [i.slug as string, i]));

    const roles: CareerRole[] = [];
    for (const fallback of CAREERS_FALLBACK) {
      const live = bySlug.get(fallback.slug);
      if (!live) continue;
      if (live.internship_status && live.internship_status.toLowerCase() !== "open") continue;
      roles.push({
        slug: fallback.slug,
        title: live.title?.trim() || fallback.title,
        summary: fallback.summary,
        location: live.location?.trim() || fallback.location,
        duration: live.duration?.trim() || fallback.duration,
      });
    }
    return roles.length > 0 ? roles : CAREERS_FALLBACK;
  } catch {
    return CAREERS_FALLBACK;
  }
}
