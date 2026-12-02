import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ProjectDetailView } from '@/components/sections/project-detail';
import { fetchAllGitHubProjects, fetchProjectBySlug } from '@/lib/github';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ayushjaipuriyar.com';

export async function generateStaticParams() {
  const projects = await fetchAllGitHubProjects();

  return projects
    .filter((project) => project.slug)
    .map((project) => ({
      slug: project.slug!,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await fetchProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found',
      description: 'The requested project could not be found.',
    };
  }

  const title = `${project.title} | Project`;
  const description =
    project.description || `Explore ${project.title} - a project by Ayush Jaipuriyar`;
  const keywords = [
    project.title,
    ...project.technologies,
    ...project.tags,
    'open source',
    'project',
    'software development',
  ];

  return {
    title,
    description,
    keywords,
    authors: [{ name: 'Ayush Jaipuriyar', url: siteUrl }],
    openGraph: {
      title,
      description,
      type: 'article',
      url: `${siteUrl}/projects/${slug}`,
      images: [
        {
          url: project.image.startsWith('http') ? project.image : `${siteUrl}${project.image}`,
          width: 1200,
          height: 630,
          alt: `${project.title} preview`,
        },
      ],
      publishedTime: project.createdAt,
      modifiedTime: project.updatedAt,
      tags: [...project.technologies, ...project.tags],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [project.image.startsWith('http') ? project.image : `${siteUrl}${project.image}`],
    },
    alternates: {
      canonical: `${siteUrl}/projects/${slug}`,
    },
  };
}

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await fetchProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: project.title,
    description: project.description,
    codeRepository: project.githubUrl,
    ...(project.liveUrl && { url: project.liveUrl }),
    programmingLanguage: project.technologies,
    dateCreated: project.createdAt,
    dateModified: project.updatedAt,
    author: {
      '@type': 'Person',
      name: 'Ayush Jaipuriyar',
      url: siteUrl,
    },
    ...(project.license && { license: project.license.url }),
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: `${siteUrl}/projects` },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.title,
        item: `${siteUrl}/projects/${slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbLd]) }}
      />
      <main className="min-h-screen">
        <Suspense fallback={<ProjectDetailSkeleton />}>
          <ProjectDetailView project={project} />
        </Suspense>
      </main>
    </>
  );
}

function ProjectDetailSkeleton() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mb-4 h-8 w-16 animate-pulse rounded bg-muted" />
      <div className="mb-6 h-12 w-3/4 animate-pulse rounded bg-muted" />
      <div className="h-96 w-full animate-pulse rounded bg-muted" />
    </div>
  );
}
