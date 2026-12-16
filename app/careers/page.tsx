import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SiteEffects from "@/components/SiteEffects";
import { getCareerRoles, internshipUrl, INTERNSHIPS_HUB_URL } from "@/lib/careers";

/* Re-fetch the internship list from the CMS at most once an hour. */
export const revalidate = 3600;

const title = "Careers at FloStudios: Creative and Media Internships";
const description =
  "Remote internships with FloStudios in podcast production, content, social media, journalism and PR, digital marketing, and UI/UX design.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/careers" },
  openGraph: {
    type: "website",
    url: "/careers",
    siteName: "FloStudios",
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "FloStudios careers" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

const arrow = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);

export default async function CareersPage() {
  const roles = await getCareerRoles();

  return (
    <>
      <Nav base="/" />
      <main id="main">
        <header className="sec-blue careers-hero">
          <div className="wrap careers-wrap">
            <span className="eyebrow">Careers</span>
            <h1 className="section-title">Make AI-powered stories with&nbsp;FloStudios</h1>
            <p className="lead">
              FloStudios is the creative and media studio of FloLabs Innovations Group. Our interns
              produce podcasts, write and publish content, run social channels, and design the
              experiences people see. These are the remote roles open with our team right&nbsp;now.
            </p>
          </div>
        </header>

        <section className="band careers-band" aria-labelledby="careers-roles-title">
          <div className="wrap careers-wrap">
            <h2 id="careers-roles-title" className="careers-count">
              {roles.length} open {roles.length === 1 ? "role" : "roles"}
            </h2>
            <ul className="careers-list">
              {roles.map((role) => (
                <li key={role.slug} className="careers-card reveal">
                  <div className="careers-card-body">
                    <h3 className="careers-card-title">{role.title}</h3>
                    <p className="careers-card-summary">{role.summary}</p>
                    <p className="careers-card-meta">
                      <span>{role.location}</span>
                      {role.duration ? <span>{role.duration}</span> : null}
                    </p>
                  </div>
                  <a
                    className="btn btn-primary careers-card-cta"
                    href={internshipUrl(role.slug)}
                    aria-label={`Apply for ${role.title}`}
                  >
                    Apply
                    {arrow}
                  </a>
                </li>
              ))}
            </ul>

            <p className="careers-all">
              Looking for something else?{" "}
              <a href={INTERNSHIPS_HUB_URL}>See all FloLabs internships</a>
            </p>
          </div>
        </section>
      </main>
      <Footer base="/" />
      <SiteEffects />
    </>
  );
}
