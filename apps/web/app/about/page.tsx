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
      alternateName: 'Ayush',
      description: personal.bio,
      url: `${siteUrl}/about`,
      image: `${siteUrl}${personal.avatar}`,
      email: personal.email,
      jobTitle: personal.tagline,
      sameAs: [personal.social.github, personal.social.linkedin, personal.social.twitter].filter(
        Boolean
      ),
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
      <DetailedExperience experience={portfolioConfig.experience} />
      <DetailedEducation education={portfolioConfig.education} />
      <AboutSkills skills={portfolioConfig.skills} />
      <Publications />
    </main>
  );
}
