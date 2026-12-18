import { graphql } from '@octokit/graphql';

const gqlQuery = `
  query($login: String!, $n: Int!) {
    user(login: $login) {
      pinnedItems(first: $n, types: REPOSITORY) {
        nodes {
          ... on Repository {
            name
            description
            url
            homepageUrl
            isFork
            isPrivate
            openGraphImageUrl
            updatedAt
            stargazerCount
            owner {
              login
            }
            previewImage: object(expression: "HEAD:assets/preview.png") {
              ... on Blob {
                oid
              }
            }
            languages(first: 20) {
              nodes {
                name
              }
            }
            repositoryTopics(first: 20) {
              nodes {
                topic {
                  name
                }
              }
            }
          }
        }
      }
    }
  }
`;

const allReposQuery = `
  query($login: String!, $n: Int!) {
    user(login: $login) {
      repositories(first: $n, orderBy: {field: UPDATED_AT, direction: DESC}, privacy: PUBLIC) {
        nodes {
          name
          description
          url
          homepageUrl
          isFork
          openGraphImageUrl
          updatedAt
          stargazerCount
          owner {
            login
          }
          previewImage: object(expression: "HEAD:assets/preview.png") {
            ... on Blob {
              oid
            }
          }
          languages(first: 20) {
            nodes {
              name
            }
          }
          repositoryTopics(first: 20) {
            nodes {
              topic {
                name
              }
            }
          }
        }
      }
    }
  }
`;

const projectDetailQuery = `
  query($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      name
      description
      url
      homepageUrl
      isFork
      isPrivate
      openGraphImageUrl
      createdAt
      updatedAt
      pushedAt
      stargazerCount
      forkCount
      watchers {
        totalCount
      }

      readme: object(expression: "HEAD:README.md") {
        ... on Blob {
          text
        }
      }

      readmeLower: object(expression: "HEAD:readme.md") {
        ... on Blob {
          text
        }
      }

      primaryLanguage {
        name
        color
      }

      languages(first: 20, orderBy: {field: SIZE, direction: DESC}) {
        edges {
          size
          node {
            name
            color
          }
        }
        totalSize
      }

      repositoryTopics(first: 20) {
        nodes {
          topic {
            name
          }
        }
      }

      latestRelease {
        name
        tagName
        publishedAt
        description
        url
      }

      releases {
        totalCount
      }

      openIssues: issues(states: OPEN) {
        totalCount
      }
      closedIssues: issues(states: CLOSED) {
        totalCount
      }
      openPullRequests: pullRequests(states: OPEN) {
        totalCount
      }
      mergedPullRequests: pullRequests(states: MERGED) {
        totalCount
      }

      licenseInfo {
        name
        spdxId
        url
      }

      owner {
        login
        avatarUrl
      }

      previewImage: object(expression: "HEAD:assets/preview.png") {
        ... on Blob {
          oid
        }
      }

      screenshots: object(expression: "HEAD:assets/screenshots") {
        ... on Tree {
          entries {
            name
            type
            oid
          }
        }
      }
    }
  }
`;

interface GitHubRepo {
  name: string;
  description: string;
  url: string;
  homepageUrl: string | null;
  isFork: boolean;
  isPrivate: boolean;
  openGraphImageUrl: string;
  updatedAt: string;
  stargazerCount: number;
  owner: {
    login: string;
  };
  previewImage: {
    oid: string;
  } | null;
  languages: {
    nodes: Array<{ name: string }>;
  };
  repositoryTopics: {
    nodes: Array<{ topic: { name: string } }>;
  };
}

interface GitHubResponse {
  user: {
    pinnedItems: {
      nodes: GitHubRepo[];
    };
  };
}

interface AllReposResponse {
  user: {
    repositories: {
      nodes: GitHubRepo[];
    };
  };
}

interface ProjectDetailResponse {
  repository: {
    name: string;
    description: string;
    url: string;
    homepageUrl: string | null;
    isFork: boolean;
    isPrivate: boolean;
    openGraphImageUrl: string;
    createdAt: string;
    updatedAt: string;
    pushedAt: string;
    stargazerCount: number;
    forkCount: number;
    watchers: {
      totalCount: number;
    };
    readme: {
      text: string;
    } | null;
    readmeLower: {
      text: string;
    } | null;
    primaryLanguage: {
      name: string;
      color: string;
    } | null;
    languages: {
      edges: Array<{
        size: number;
        node: {
          name: string;
          color: string;
        };
      }>;
      totalSize: number;
    };
    repositoryTopics: {
      nodes: Array<{ topic: { name: string } }>;
    };
    latestRelease: {
      name: string;
      tagName: string;
      publishedAt: string;
      description: string;
      url: string;
    } | null;
    releases: {
      totalCount: number;
    };
    openIssues: {
      totalCount: number;
    };
    closedIssues: {
      totalCount: number;
    };
    openPullRequests: {
      totalCount: number;
    };
    mergedPullRequests: {
      totalCount: number;
    };
    licenseInfo: {
      name: string;
      spdxId: string;
      url: string;
    } | null;
    owner: {
      login: string;
      avatarUrl: string;
    };
    previewImage: {
      oid: string;
    } | null;
    screenshots: {
      entries: Array<{
        name: string;
        type: string;
        oid: string;
      }>;
    } | null;
  };
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  isPrivate?: boolean;
  featured?: boolean;
  updatedAt?: string;
  stargazerCount?: number;
  slug?: string;
}

export interface ProjectDetail extends Project {
  slug: string;
  repoName: string;
  owner: string;
  readme: string | null;
  createdAt: string;
  pushedAt: string;
  forkCount: number;
  watchersCount: number;
  primaryLanguage: {
    name: string;
    color: string;
  } | null;
  languageStats: Array<{
    name: string;
    color: string;
    percentage: number;
  }>;
  latestRelease: {
    name: string;
    tagName: string;
    publishedAt: string;
    description: string;
    url: string;
  } | null;
  releasesCount: number;
  openIssuesCount: number;
  closedIssuesCount: number;
  openPRsCount: number;
  mergedPRsCount: number;
  license: {
    name: string;
    spdxId: string;
    url: string;
  } | null;
  screenshots: string[];
}

const DEFAULT_PROJECT_IMAGE = '/images/projects/default.webp';

// Repo-name words that need exact casing instead of Capitalized.
const TITLE_WORDS: Record<string, string> = {
  animepahe: 'AnimePahe',
  github: 'GitHub',
  oklch: 'OKLCH',
  api: 'API',
  cli: 'CLI',
  dl: 'DL',
  gui: 'GUI',
  mcp: 'MCP',
  css: 'CSS',
  html: 'HTML',
  js: 'JS',
  ts: 'TS',
  sql: 'SQL',
  sdk: 'SDK',
  ui: 'UI',
  ai: 'AI',
  llm: 'LLM',
  http: 'HTTP',
  rest: 'REST',
};

function formatTitle(repoName: string): string {
  return repoName
    .split('-')
    .map((word) => TITLE_WORDS[word.toLowerCase()] ?? word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function generateSlug(repoName: string): string {
  return repoName.toLowerCase().trim();
}

export function slugToRepoName(slug: string): string {
  return slug;
}

function getRepoImageUrl(
  owner: string,
  repoName: string,
  hasPreview: boolean,
  openGraphImageUrl?: string,
  isPrivate?: boolean
): string {
  if (hasPreview) {
    // HEAD = repo default branch (ColorCraft's is dev, not main).
    // Private repos can't serve raw files publicly, so their preview is
    // hosted on this site instead (apps/web/public/images/projects).
    if (isPrivate) {
      return `/images/projects/${repoName}-preview.png`;
    }
    return `https://github.com/${owner}/${repoName}/raw/HEAD/assets/preview.png`;
  }
  // GitHub's generated share card beats a placeholder for public repos.
  // Private repos only get the owner avatar there, so skip those.
  if (openGraphImageUrl && !isPrivate) {
    return openGraphImageUrl;
  }
  return DEFAULT_PROJECT_IMAGE;
}

export async function fetchGitHubProjects(): Promise<Project[]> {
  const token = process.env.GITHUB_TOKEN;
  const username = process.env.GITHUB_USERNAME || 'ayushjaipuriyar';
  const limit = parseInt(process.env.PROJECTS_LIMIT || '6', 10);

  if (!token) {
    console.warn('⚠️  No GITHUB_TOKEN found. Using fallback projects.');
    return [];
  }

  try {
    const graphqlWithAuth = graphql.defaults({
      headers: {
        authorization: `token ${token}`,
      },
    });

    const response = await graphqlWithAuth<GitHubResponse>(gqlQuery, {
      login: username,
      n: limit,
    });

    const repos = response.user.pinnedItems.nodes.filter((repo) => !repo.isFork);

    const projects: Project[] = repos.map((repo, index) => {
      const technologies = repo.languages.nodes.map((lang) => lang.name);
      const tags = repo.repositoryTopics.nodes.map((t) => t.topic.name);
      const hasPreview = repo.previewImage !== null;

      return {
        id: repo.name,
        slug: generateSlug(repo.name),
        title: formatTitle(repo.name),
        description: repo.description || 'No description available',
        image: getRepoImageUrl(
          repo.owner.login,
          repo.name,
          hasPreview,
          repo.openGraphImageUrl,
          repo.isPrivate
        ),
        technologies: technologies.slice(0, 5),
        tags: tags,
        liveUrl: repo.homepageUrl || undefined,
        githubUrl: repo.url,
        isPrivate: repo.isPrivate,
        featured: index < 3,
        updatedAt: repo.updatedAt,
        stargazerCount: repo.stargazerCount,
      };
    });

    return projects;
  } catch (error) {
    console.error('Error fetching GitHub projects:', error);
    return [];
  }
}

export async function fetchAllGitHubProjects(): Promise<Project[]> {
  const token = process.env.GITHUB_TOKEN;
  const username = process.env.GITHUB_USERNAME || 'ayushjaipuriyar';
  const limit = 100; // Fetch up to 100 repos

  if (!token) {
    console.warn('⚠️  No GITHUB_TOKEN found. Using fallback projects.');
    return [];
  }

  try {
    const graphqlWithAuth = graphql.defaults({
      headers: {
        authorization: `token ${token}`,
      },
    });

    const response = await graphqlWithAuth<AllReposResponse>(allReposQuery, {
      login: username,
      n: limit,
    });

    // Repos in this list can belong to another owner (org repos the account can
    // push to). They have no page under /projects, so keep them out of the sitemap.
    const repos = response.user.repositories.nodes.filter(
      (repo) => !repo.isFork && repo.owner.login === username
    );

    const projects: Project[] = repos.map((repo) => {
      const technologies = repo.languages.nodes.map((lang) => lang.name);
      const tags = repo.repositoryTopics.nodes.map((t) => t.topic.name);
      const hasPreview = repo.previewImage !== null;

      return {
        id: repo.name,
        slug: generateSlug(repo.name),
        title: formatTitle(repo.name),
        description: repo.description || 'No description available',
        image: getRepoImageUrl(
          repo.owner.login,
          repo.name,
          hasPreview,
          repo.openGraphImageUrl,
          repo.isPrivate
        ),
        technologies: technologies,
        tags: tags,
        liveUrl: repo.homepageUrl || undefined,
        githubUrl: repo.url,
        featured: false,
        updatedAt: repo.updatedAt,
        stargazerCount: repo.stargazerCount,
      };
    });

    return projects;
  } catch (error) {
    console.error('Error fetching all GitHub projects:', error);
    return [];
  }
}

export async function fetchProjectBySlug(slug: string): Promise<ProjectDetail | null> {
  const token = process.env.GITHUB_TOKEN;
  const username = process.env.GITHUB_USERNAME || 'ayushjaipuriyar';

  if (!token) {
    console.warn('⚠️  No GITHUB_TOKEN found.');
    return null;
  }

  try {
    const repoName = slugToRepoName(slug);
    const graphqlWithAuth = graphql.defaults({
      headers: {
        authorization: `token ${token}`,
      },
    });

    const response = await graphqlWithAuth<ProjectDetailResponse>(projectDetailQuery, {
      owner: username,
      name: repoName,
    });

    const repo = response.repository;

    if (!repo || repo.isFork || repo.isPrivate) {
      return null;
    }

    // Extract README (try different casings)
    const readme = repo.readme?.text || repo.readmeLower?.text || null;

    // Calculate language percentages
    const totalSize = repo.languages.totalSize;
    const languageStats =
      totalSize > 0
        ? repo.languages.edges.map((edge) => ({
            name: edge.node.name,
            color: edge.node.color || '#cccccc',
            percentage: (edge.size / totalSize) * 100,
          }))
        : [];

    // Extract screenshots
    const screenshots: string[] = [];
    if (repo.screenshots?.entries) {
      screenshots.push(
        ...repo.screenshots.entries
          .filter(
            (entry) => entry.type === 'blob' && /\.(png|jpg|jpeg|webp|gif)$/i.test(entry.name)
          )
          .map(
            (entry) =>
              `https://raw.githubusercontent.com/${username}/${repoName}/main/assets/screenshots/${entry.name}`
          )
      );
    }

    const hasPreview = repo.previewImage !== null;

    return {
      // Basic fields
      id: repo.name,
      slug: generateSlug(repo.name),
      repoName: repo.name,
      owner: repo.owner.login,
      title: formatTitle(repo.name),
      description: repo.description || 'No description available',
      image: getRepoImageUrl(
        repo.owner.login,
        repo.name,
        hasPreview,
        repo.openGraphImageUrl,
        repo.isPrivate
      ),

      // URLs
      githubUrl: repo.url,
      liveUrl: repo.homepageUrl || undefined,

      // Technologies and tags
      technologies: repo.languages.edges.map((edge) => edge.node.name),
      tags: repo.repositoryTopics.nodes.map((t) => t.topic.name),

      // Stats
      stargazerCount: repo.stargazerCount,
      forkCount: repo.forkCount,
      watchersCount: repo.watchers.totalCount,

      // Dates
      createdAt: repo.createdAt,
      updatedAt: repo.updatedAt,
      pushedAt: repo.pushedAt,

      // README
      readme,

      // Languages
      primaryLanguage: repo.primaryLanguage,
      languageStats,

      // Release info
      latestRelease: repo.latestRelease
        ? {
            name: repo.latestRelease.name,
            tagName: repo.latestRelease.tagName,
            publishedAt: repo.latestRelease.publishedAt,
            description: repo.latestRelease.description || '',
            url: repo.latestRelease.url,
          }
        : null,
      releasesCount: repo.releases.totalCount,

      // Issues/PRs
      openIssuesCount: repo.openIssues.totalCount,
      closedIssuesCount: repo.closedIssues.totalCount,
      openPRsCount: repo.openPullRequests.totalCount,
      mergedPRsCount: repo.mergedPullRequests.totalCount,

      // License
      license: repo.licenseInfo,

      // Media
      screenshots,
    };
  } catch (error) {
    console.error(`Error fetching project ${slug}:`, error);
    return null;
  }
}
