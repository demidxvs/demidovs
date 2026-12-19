import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { LocalTime, Email } from "./motion";
import styles from "./profile.module.css";
import {
  CONTACT_EMAIL,
  HOME_DESCRIPTION,
  HOME_TITLE,
  PERSON_NAME,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/lib/site";
const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: PERSON_NAME,
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PERSON_NAME,
      url: SITE_URL,
      email: CONTACT_EMAIL,
      jobTitle: "Founder & Product Developer",
      sameAs: SOCIAL_LINKS,
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Python",
        "PostgreSQL",
        "Supabase",
        "SEO",
      ],
    },
  ],
};

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

export default function Home() {
  return (
    <main className={`${styles.page} ${GeistSans.className} ${GeistMono.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }} />
      <div className={styles.profile}>
        <h1>{PERSON_NAME}</h1>
        <div className={styles.role}>Founder</div>
        <p>I’m building <a href="https://carfora.lv/">CarFora</a>, a marketplace for buying and selling cars in Latvia.</p>
        <p>For the past 5 years, I’ve helped startups and small businesses build digital products, launch them, and find their first customers.</p>
        <p>I also help teams use AI to cut down on routine work, like sorting through spreadsheets and preparing reports.</p>
        <LocalTime />
        <div id="contact" className={styles.links}>
          <a href={SOCIAL_LINKS[0]}>GitHub</a>
          <a href={SOCIAL_LINKS[1]}>LinkedIn</a>
          <a href={SOCIAL_LINKS[2]}>Telegram</a>
          <Email address={CONTACT_EMAIL} />
        </div>
      </div>
    </main>
  );
}
