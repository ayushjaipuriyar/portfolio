import { portfolioConfig } from '@portfolio/shared';
import { HomeWithLoading } from '@/components/home-with-loading';
import { fetchGitHubProjects } from '@/lib/github';

export default async function Home() {
  // Fetch projects from GitHub using Octokit
  const githubProjects = await fetchGitHubProjects();

  // Projects that only exist in config (no public repo, e.g. ConvoDeck) are
  // pinned on GitHub by hand, so prepend them explicitly.
  const configOnly = portfolioConfig.projects.filter(
    (project) => project.featured && !project.githubUrl
  );

  // Use GitHub projects if available, otherwise fallback to config
  const projects =
    githubProjects.length > 0
      ? [...configOnly, ...githubProjects].slice(0, 6)
      : portfolioConfig.projects;

  return (
    <HomeWithLoading
      personalInfo={portfolioConfig.personal}
      skills={portfolioConfig.skills}
      projects={projects}
    />
  );
}
