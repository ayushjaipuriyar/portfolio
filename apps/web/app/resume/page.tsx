import { portfolioConfig } from '@portfolio/shared';
import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ayushjaipuriyar.com';
const { personal, experience, education, skills } = portfolioConfig;

export const metadata: Metadata = {
  title: 'Résumé — Ayush Jaipuriyar, Full Stack Software Engineer',
  description:
    'Résumé of Ayush Jaipuriyar, a full stack engineer building multi-tenant, AI-powered products with TypeScript, Express, PostgreSQL, React Native and Cloudflare Workers. Currently at Seabuddy.',
  alternates: { canonical: `${siteUrl}/resume` },
  openGraph: {
    title: 'Résumé — Ayush Jaipuriyar',
    description:
      'Full stack engineer: multi-tenant platforms, RAG document search, event-driven pipelines. Currently at Seabuddy.',
    url: `${siteUrl}/resume`,
    type: 'profile',
  },
};

function dates(start: string, end: string | undefined, current?: boolean) {
  const fmt = (d: string) =>
    d ? new Date(`${d}-01`).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '';
  return `${fmt(start)} – ${current || !end ? 'Present' : fmt(end)}`;
}

export default function ResumePage() {
  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    dateModified: new Date().toISOString(),
    mainEntity: {
      '@type': 'Person',
      name: personal.name,
      alternateName: personal.alternateNames,
      jobTitle: personal.tagline,
      description: personal.bio,
      email: personal.email,
      url: `${siteUrl}/resume`,
      image: `${siteUrl}${personal.avatar}`,
      sameAs: [
        personal.social.github,
        personal.social.linkedin,
        personal.social.scholar,
        personal.social.orcid,
        personal.social.semanticScholar,
      ].filter(Boolean),
      knowsAbout: skills.map((skill) => skill.name),
      alumniOf: education.map((e) => ({
        '@type': 'CollegeOrUniversity',
        name: e.institution,
      })),
      worksFor: experience
        .filter((job) => job.current)
        .map((job) => ({ '@type': 'Organization', name: job.company })),
    },
  };

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
      />

      <p className="text-xs font-semibold uppercase tracking-widest text-primary">
        Résumé · Updated{' '}
        {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">{personal.name}</h1>
      <p className="mt-1 text-lg text-muted-foreground">{personal.tagline}</p>

      <p className="mt-6 leading-relaxed">{personal.bio}</p>

      <p className="mt-6 flex flex-wrap gap-3 text-sm">
        <a className="text-primary underline" href={`mailto:${personal.email}`}>
          {personal.email}
        </a>
        <a className="text-primary underline" href={personal.social.github}>
          GitHub
        </a>
        <a className="text-primary underline" href={personal.social.linkedin}>
          LinkedIn
        </a>
        <a className="text-primary underline" href="/resume.pdf">
          Download PDF
        </a>
      </p>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>
        {experience.map((job) => (
          <article key={job.id} className="mt-6">
            <h3 className="text-lg font-semibold">
              {job.position} · {job.company}
            </h3>
            <p className="text-sm text-muted-foreground">
              {job.location} · {dates(job.startDate, job.endDate, job.current)}
            </p>
            <p className="mt-2 text-sm leading-relaxed">{job.description}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed">
              {job.achievements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            {job.technologies?.length > 0 && (
              <p className="mt-2 text-xs text-muted-foreground">{job.technologies.join(' · ')}</p>
            )}
          </article>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">Education</h2>
        {education.map((edu) => (
          <article key={edu.id} className="mt-6">
            <h3 className="text-lg font-semibold">
              {edu.degree} {edu.field} · {edu.institution}
            </h3>
            <p className="text-sm text-muted-foreground">
              {edu.location} · {dates(edu.startDate, edu.endDate, edu.current)}
            </p>
            {edu.description && <p className="mt-2 text-sm leading-relaxed">{edu.description}</p>}
            {edu.achievements && edu.achievements.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed">
                {edu.achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">Skills</h2>
        <p className="mt-3 text-sm leading-relaxed">{skills.map((s) => s.name).join(' · ')}</p>
      </section>
    </main>
  );
}
