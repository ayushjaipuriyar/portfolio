'use client';

import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  Clock,
  ExternalLink,
  Eye,
  FileCode,
  GitFork,
  Github,
  GitPullRequest,
  Scale,
  Star,
  Tag,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MarkdownRenderer } from '@/components/ui/markdown-renderer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { ProjectDetail } from '@/lib/github';

interface ProjectDetailViewProps {
  project: ProjectDetail;
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 md:px-12 lg:px-24">
      {/* Back Button */}
      <Link href="/projects">
        <Button variant="ghost" size="sm" className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Projects
        </Button>
      </Link>

      {/* Project Header */}
      <ProjectHeader project={project} />

      {/* Main Content Grid */}
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="readme" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="readme">README</TabsTrigger>
              <TabsTrigger value="screenshots">Screenshots</TabsTrigger>
              <TabsTrigger value="stats">Statistics</TabsTrigger>
            </TabsList>

            <TabsContent value="readme" className="mt-6">
              <ReadmeSection readme={project.readme} repoUrl={project.githubUrl} />
            </TabsContent>

            <TabsContent value="screenshots" className="mt-6">
              <ScreenshotsSection screenshots={project.screenshots} title={project.title} />
            </TabsContent>

            <TabsContent value="stats" className="mt-6">
              <StatisticsSection project={project} />
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          <ProjectMetadata project={project} />
          <LanguageBreakdown languages={project.languageStats} />
          {project.latestRelease && <LatestRelease release={project.latestRelease} />}
        </div>
      </div>
    </div>
  );
}

function ProjectHeader({ project }: { project: ProjectDetail }) {
  return (
    <div className="mb-8">
      <h1 className="mb-4 text-4xl font-bold sm:text-5xl">{project.title}</h1>
      <p className="mb-6 text-lg text-muted-foreground">{project.description}</p>

      {/* Preview Image */}
      <div className="relative mb-6 h-64 w-full overflow-hidden rounded-lg sm:h-96">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4">
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <Button>
              <Github className="mr-2 h-4 w-4" />
              View on GitHub
            </Button>
          </a>
        )}
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="secondary">
              <ExternalLink className="mr-2 h-4 w-4" />
              Live Demo
            </Button>
          </a>
        )}
      </div>

      {/* Technology Badges */}
      <div className="mt-6 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <Badge key={tech} variant="default">
            {tech}
          </Badge>
        ))}
        {project.tags.map((tag) => (
          <Badge key={tag} variant="outline">
            {tag}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function ReadmeSection({ readme, repoUrl }: { readme: string | null; repoUrl?: string }) {
  if (!readme) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>README</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No README available for this project.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>README</CardTitle>
      </CardHeader>
      <CardContent>
        <MarkdownRenderer content={readme} repoUrl={repoUrl} />
      </CardContent>
    </Card>
  );
}

function ScreenshotsSection({ screenshots, title }: { screenshots: string[]; title: string }) {
  if (screenshots.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Screenshots</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No screenshots available for this project.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Screenshots ({screenshots.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2">
          {screenshots.map((screenshot, index) => (
            <div key={screenshot} className="relative h-48 overflow-hidden rounded-lg">
              <Image
                src={screenshot}
                alt={`${title} screenshot ${index + 1}`}
                fill
                className="object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function StatisticsSection({ project }: { project: ProjectDetail }) {
  const stats = [
    {
      label: 'Open Issues',
      value: project.openIssuesCount,
      icon: AlertCircle,
      color: 'text-yellow-500',
    },
    {
      label: 'Closed Issues',
      value: project.closedIssuesCount,
      icon: AlertCircle,
      color: 'text-green-500',
    },
    {
      label: 'Open PRs',
      value: project.openPRsCount,
      icon: GitPullRequest,
      color: 'text-blue-500',
    },
    {
      label: 'Merged PRs',
      value: project.mergedPRsCount,
      icon: GitPullRequest,
      color: 'text-purple-500',
    },
    {
      label: 'Releases',
      value: project.releasesCount,
      icon: Tag,
      color: 'text-primary',
    },
  ];

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return 'Unknown';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return 'Unknown';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Repository Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3 rounded-lg border p-4">
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Activity Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Created</p>
                <p className="text-sm text-muted-foreground">{formatDate(project.createdAt)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Last Updated</p>
                <p className="text-sm text-muted-foreground">{formatDate(project.updatedAt)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Last Push</p>
                <p className="text-sm text-muted-foreground">{formatDate(project.pushedAt)}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ProjectMetadata({ project }: { project: ProjectDetail }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Info</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <div>
              <p className="text-sm text-muted-foreground">Stars</p>
              <p className="font-semibold">{project.stargazerCount}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <GitFork className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Forks</p>
              <p className="font-semibold">{project.forkCount}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Eye className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Watchers</p>
              <p className="font-semibold">{project.watchersCount}</p>
            </div>
          </div>
          {project.license && (
            <div className="flex items-center gap-3">
              <Scale className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">License</p>
                <a
                  href={project.license.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary hover:underline"
                >
                  {project.license.name}
                </a>
              </div>
            </div>
          )}
          {project.primaryLanguage && (
            <div className="flex items-center gap-3">
              <FileCode className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Primary Language</p>
                <div className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: project.primaryLanguage.color }}
                  />
                  <p className="font-semibold">{project.primaryLanguage.name}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function LanguageBreakdown({
  languages,
}: {
  languages: Array<{ name: string; color: string; percentage: number }>;
}) {
  if (languages.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Language Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {languages.map((lang) => (
            <div key={lang.name}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: lang.color }} />
                  <span>{lang.name}</span>
                </div>
                <span className="text-muted-foreground">{lang.percentage.toFixed(1)}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${lang.percentage}%`,
                    backgroundColor: lang.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function LatestRelease({
  release,
}: {
  release: {
    name: string;
    tagName: string;
    publishedAt: string;
    description: string;
    url: string;
  };
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Latest Release</CardTitle>
        <CardDescription>{release.name || release.tagName}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Tag className="h-4 w-4" />
            <span>{release.tagName}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>
              {new Date(release.publishedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </div>
          {release.description && (
            <p className="line-clamp-3 text-sm text-muted-foreground">
              {release.description
                .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
                .replace(/[#*_`>]+/g, '')
                .replace(/\s+/g, ' ')
                .trim()}
            </p>
          )}
          <a href={release.url} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="w-full">
              View Release Notes
              <ExternalLink className="ml-2 h-3 w-3" />
            </Button>
          </a>
        </div>
      </CardContent>
    </Card>
  );
}
