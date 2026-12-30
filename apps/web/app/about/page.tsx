import { portfolioConfig } from '@portfolio/shared';
import type { Metadata } from 'next';
import { AboutHero } from '@/components/about/about-hero';
import { AboutSkills } from '@/components/about/about-skills';
import { BackButton } from '@/components/about/back-button';
import { DetailedEducation } from '@/components/about/detailed-education';
import { DetailedExperience } from '@/components/about/detailed-experience';
import { Publications } from '@/components/about/publications';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ayushjaipuriyar.com';

export const metadata: Metadata = {
  title: 'About',
  description: `Learn more about ${portfolioConfig.personal.name} - ${portfolioConfig.personal.tagline}. Full Stack Software Engineer with expertise in distributed systems, microservices, and cloud infrastructure.`,
  alternates: {
    canonical: `${siteUrl}/about`,
  },
  openGraph: {
    title: `About ${portfolioConfig.personal.name}`,
    description: `Learn more about ${portfolioConfig.personal.name} - ${portfolioConfig.personal.tagline}`,
    url: `${siteUrl}/about`,
    type: 'profile',
  },
};

export default function AboutPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ayushjaipuriyar.com';
  const { personal, skills, experience } = portfolioConfig;
  const currentRole = experience.find((job) => job.current);

  // Google reads Person only as the mainEntity of a ProfilePage, so the person
  // markup lives here rather than on every route.
  const profileLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    dateCreated: '2024-01-01',
    dateModified: new Date().toISOString(),
    mainEntity: {
      '@type': 'Person',
      name: personal.name,
      alternateName: personal.alternateNames,
      description: personal.bio,
      url: `${siteUrl}/about`,
      image: `${siteUrl}${personal.avatar}`,
      email: personal.email,
      jobTitle: personal.tagline,
      sameAs: [
        personal.social.github,
        personal.social.linkedin,
        personal.social.twitter,
        personal.social.scholar,
        personal.social.orcid,
        personal.social.semanticScholar,
      ].filter(Boolean),
      knowsAbout: skills.map((skill) => skill.name),
      ...(currentRole && {
        worksFor: {
          '@type': 'Organization',
          name: currentRole.company,
        },
      }),
      alumniOf: portfolioConfig.education.map((edu) => ({
        '@type': 'CollegeOrUniversity',
        name: edu.institution,
      })),
    },
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileLd) }}
      />
      <BackButton />
      <AboutHero personalInfo={portfolioConfig.personal} />
      <section className="px-4 pb-4 sm:px-6 md:px-12 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-xl font-bold md:text-2xl">Who is Ayush Jaipuriyar?</h2>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
            Ayush Jaipuriyar is a full stack and backend engineer working on a multi-tenant,
            AI-powered maritime platform at Seabuddy, used by 3,000 seafarers across 33 shipping
            companies. He builds with Express, PostgreSQL, React Native and Cloudflare Workers,
            ships AI features on Cloudflare AutoRAG and Workers AI, and previously cut API latency
            45% and deployments from two hours to ten minutes at Healthtrip.
          </p>
          <p className="mt-3 max-w-3xl text-xs leading-relaxed text-muted-foreground/70">
            A note on the name: Jaipuriyar — with a y — is the spelling used here. Ayush Jaipuriar
            without the y is a different engineer.
          </p>
        </div>
      </section>
      <DetailedExperience experience={portfolioConfig.experience} />
      <DetailedEducation education={portfolioConfig.education} />
      <AboutSkills skills={portfolioConfig.skills} />
      <Publications />
    </main>
  );
}
