// Function tools for the voice agent

import { llm } from '@livekit/agents';
import { type PortfolioConfig, portfolioConfig } from '@portfolio/shared';
import { z } from 'zod';
import { errorHandler } from './error-handler';
import { logger } from './logger';
import { sessionMonitor } from './session-monitor';

// Portfolio Data Provider
class PortfolioDataProvider {
  private data: PortfolioConfig;

  constructor() {
    this.data = portfolioConfig;
  }

  getExperienceSummary(company?: string): string {
    let experiences = this.data.experience;

    if (company) {
      experiences = experiences.filter((exp) =>
        exp.company.toLowerCase().includes(company.toLowerCase())
      );
    }

    if (!experiences.length) {
      return company
        ? `No experience found for company: ${company}`
        : 'No experience information available.';
    }

    return experiences.map((exp) => this.formatExperience(exp)).join('\n\n');
  }

  private formatExperience(exp: Experience): string {
    const period = exp.current ? `${exp.startDate} - Present` : `${exp.startDate} - ${exp.endDate}`;
    const achievements = exp.achievements.map((a, i) => `  ${i + 1}. ${a}`).join('\n');
    const technologies = exp.technologies.join(', ');

    return `${exp.position} at ${exp.company}
Location: ${exp.location}
Period: ${period}

${exp.description}

Key Achievements:
${achievements}

Technologies: ${technologies}`;
  }

  getProjectDetails(featured?: boolean, projectId?: string): string {
    let projects = this.data.projects;

    if (projectId) {
      projects = projects.filter((p) => p.id === projectId);
    } else if (featured) {
      projects = projects.filter((p) => p.featured);
    }

    if (!projects.length) {
      return projectId ? `No project found with ID: ${projectId}` : 'No projects available.';
    }

    return projects.map((p) => this.formatProject(p)).join('\n\n');
  }

  private formatProject(project: Project): string {
    const technologies = project.technologies.join(', ');
    const links: string[] = [];

    if (project.liveUrl) links.push(`Live: ${project.liveUrl}`);
    if (project.githubUrl) links.push(`GitHub: ${project.githubUrl}`);

    const linksSection = links.length ? `\nLinks: ${links.join(' | ')}` : '';
    const stats = project.stargazerCount ? `\nGitHub Stars: ${project.stargazerCount}` : '';

    return `${project.title}
${project.description}

Technologies: ${technologies}${linksSection}${stats}`;
  }

  getSkillsByCategory(category?: string): string {
    let skills = this.data.skills;

    if (category) {
      skills = skills.filter((s) => s.category.toLowerCase() === category.toLowerCase());
    }

    if (!skills.length) {
      return category
        ? `No skills found in category: ${category}`
        : 'No skills information available.';
    }

    const grouped = this.groupSkillsByCategory(skills);

    return Object.entries(grouped)
      .map(
        ([cat, skillList]) =>
          `${this.formatCategoryName(cat)}: ${skillList.map((s) => s.name).join(', ')}`
      )
      .join('\n\n');
  }

  private groupSkillsByCategory(skills: Skill[]): Record<string, Skill[]> {
    return skills.reduce(
      (acc, skill) => {
        if (!acc[skill.category]) acc[skill.category] = [];
        acc[skill.category].push(skill);
        return acc;
      },
      {} as Record<string, Skill[]>
    );
  }

  private formatCategoryName(category: string): string {
    const categoryMap: Record<string, string> = {
      frontend: 'Frontend Technologies',
      backend: 'Backend Technologies',
      tools: 'Tools & DevOps',
      other: 'Other Skills',
    };
    return categoryMap[category] || category;
  }

  getEducationSummary(): string {
    const education = this.data.education;
    if (!education.length) return 'No education information available.';
    return education.map((edu) => this.formatEducation(edu)).join('\n\n');
  }

  private formatEducation(edu: Education): string {
    const period = edu.current ? `${edu.startDate} - Present` : `${edu.startDate} - ${edu.endDate}`;

    let result = `${edu.degree} in ${edu.field}
${edu.institution}, ${edu.location}
Period: ${period}`;

    if (edu.description) result += `\n\n${edu.description}`;
    if (edu.achievements?.length) {
      const achievements = edu.achievements.map((a, i) => `  ${i + 1}. ${a}`).join('\n');
      result += `\n\nKey Achievements:\n${achievements}`;
    }

    return result;
  }

  getContactInfo(): string {
    const { personal } = this.data;
    const { social } = personal;

    const contactLines = [`Name: ${personal.name}`, `Email: ${personal.email}`];

    if (social.meetingLink) contactLines.push(`Schedule a Meeting: ${social.meetingLink}`);
    if (social.github) contactLines.push(`GitHub: ${social.github}`);
    if (social.linkedin) contactLines.push(`LinkedIn: ${social.linkedin}`);
    if (social.resumeLink) contactLines.push(`Resume: ${social.resumeLink}`);

    return contactLines.join('\n');
  }

  getPersonalInfo(): string {
    const { personal } = this.data;
    return `${personal.name} - ${personal.tagline}\n\n${personal.bio}`;
  }

  getPortfolioSummary(): string {
    const { personal, experience, projects, skills, education } = this.data;
    const featuredProjects = projects.filter((p) => p.featured);
    const categories = new Set(skills.map((s) => s.category));

    return `${personal.name} - ${personal.tagline}

${personal.bio}

Experience: ${experience.length} positions
Projects: ${projects.length} total (${featuredProjects.length} featured)
Skills: ${skills.length} technical skills across ${categories.size} categories
Education: ${education.length} degrees

Contact: ${personal.email}
Meeting Link: ${personal.social.meetingLink || 'Not available'}`;
  }

  searchPortfolio(query: string): string {
    const normalizedQuery = query.toLowerCase();
    const results: string[] = [];

    // Search in experience
    const relevantExperience = this.data.experience.filter(
      (exp) =>
        exp.company.toLowerCase().includes(normalizedQuery) ||
        exp.position.toLowerCase().includes(normalizedQuery) ||
        exp.description.toLowerCase().includes(normalizedQuery) ||
        exp.achievements.some((a) => a.toLowerCase().includes(normalizedQuery)) ||
        exp.technologies.some((t) => t.toLowerCase().includes(normalizedQuery))
    );

    if (relevantExperience.length) {
      results.push('RELEVANT EXPERIENCE:');
      results.push(relevantExperience.map((exp) => this.formatExperience(exp)).join('\n\n'));
    }

    // Search in projects
    const relevantProjects = this.data.projects.filter(
      (proj) =>
        proj.title.toLowerCase().includes(normalizedQuery) ||
        proj.description.toLowerCase().includes(normalizedQuery) ||
        proj.technologies.some((t) => t.toLowerCase().includes(normalizedQuery))
    );

    if (relevantProjects.length) {
      results.push('\nRELEVANT PROJECTS:');
      results.push(relevantProjects.map((proj) => this.formatProject(proj)).join('\n\n'));
    }

    // Search in skills
    const relevantSkills = this.data.skills.filter((skill) =>
      skill.name.toLowerCase().includes(normalizedQuery)
    );

    if (relevantSkills.length) {
      results.push('\nRELEVANT SKILLS:');
      results.push(relevantSkills.map((s) => s.name).join(', '));
    }

    return results.length ? results.join('\n') : `No results found for: ${query}`;
  }
}

// Create singleton instance
const portfolioDataProvider = new PortfolioDataProvider();

// Tool schemas
const experienceParams = z.object({
  company: z.string().optional().describe('Optional company name to filter experience by'),
});

const projectsParams = z.object({
  featured: z.boolean().optional().describe('If true, only return featured projects'),
  projectId: z.string().optional().describe('Optional project ID to get specific project'),
});

const skillsParams = z.object({
  category: z
    .enum(['frontend', 'backend', 'tools', 'other'])
    .optional()
    .describe('Optional category to filter skills by'),
});

const searchParams = z.object({
  query: z.string().describe('Search query to find relevant portfolio information'),
});

// Tool implementations
export const tools = {
  getExperience: llm.tool({
    description:
      'Get detailed information about work experience, including positions, companies, achievements, and technologies used.',
    parameters: experienceParams,
    execute: async ({ company }) => {
      logger.info('Getting experience information', { company });
      try {
        const result = portfolioDataProvider.getExperienceSummary(company);
        sessionMonitor.trackAgentMessage('current');
        return result;
      } catch (error) {
        sessionMonitor.trackError('current', 'get_experience');
        return errorHandler.handleLlmError(error as Error);
      }
    },
  }),

  getProjects: llm.tool({
    description:
      'Get information about projects, including descriptions, technologies used, and links.',
    parameters: projectsParams,
    execute: async ({ featured, projectId }) => {
      logger.info('Getting projects information', { featured, projectId });
      try {
        const result = portfolioDataProvider.getProjectDetails(featured, projectId);
        sessionMonitor.trackAgentMessage('current');
        return result;
      } catch (error) {
        sessionMonitor.trackError('current', 'get_projects');
        return errorHandler.handleLlmError(error as Error);
      }
    },
  }),

  getSkills: llm.tool({
    description:
      'Get a list of technical skills organized by category (frontend, backend, tools, other).',
    parameters: skillsParams,
    execute: async ({ category }) => {
      logger.info('Getting skills information', { category });
      try {
        const result = portfolioDataProvider.getSkillsByCategory(category);
        sessionMonitor.trackAgentMessage('current');
        return result;
      } catch (error) {
        sessionMonitor.trackError('current', 'get_skills');
        return errorHandler.handleLlmError(error as Error);
      }
    },
  }),

  getEducation: llm.tool({
    description:
      'Get information about educational background, including degrees, institutions, dates, and academic achievements.',
    parameters: z.object({}),
    execute: async () => {
      logger.info('Getting education information');
      try {
        const result = portfolioDataProvider.getEducationSummary();
        sessionMonitor.trackAgentMessage('current');
        return result;
      } catch (error) {
        sessionMonitor.trackError('current', 'get_education');
        return errorHandler.handleLlmError(error as Error);
      }
    },
  }),

  getContactInfo: llm.tool({
    description:
      'Get contact information including email, meeting link, GitHub, LinkedIn, and resume link.',
    parameters: z.object({}),
    execute: async () => {
      logger.info('Getting contact information');
      try {
        const result = portfolioDataProvider.getContactInfo();
        sessionMonitor.trackAgentMessage('current');
        return result;
      } catch (error) {
        sessionMonitor.trackError('current', 'get_contact_info');
        return errorHandler.handleLlmError(error as Error);
      }
    },
  }),

  getPersonalInfo: llm.tool({
    description: 'Get personal information including name, tagline, and bio/summary.',
    parameters: z.object({}),
    execute: async () => {
      logger.info('Getting personal information');
      try {
        const result = portfolioDataProvider.getPersonalInfo();
        sessionMonitor.trackAgentMessage('current');
        return result;
      } catch (error) {
        sessionMonitor.trackError('current', 'get_personal_info');
        return errorHandler.handleLlmError(error as Error);
      }
    },
  }),

  getPortfolioSummary: llm.tool({
    description:
      'Get a high-level summary of the entire portfolio including counts of experience, projects, skills, and education.',
    parameters: z.object({}),
    execute: async () => {
      logger.info('Getting portfolio summary');
      try {
        const result = portfolioDataProvider.getPortfolioSummary();
        sessionMonitor.trackAgentMessage('current');
        return result;
      } catch (error) {
        sessionMonitor.trackError('current', 'get_portfolio_summary');
        return errorHandler.handleLlmError(error as Error);
      }
    },
  }),

  searchPortfolio: llm.tool({
    description:
      'Search across all portfolio data (experience, projects, skills) for content matching a query.',
    parameters: searchParams,
    execute: async ({ query }) => {
      logger.info('Searching portfolio', { query });
      try {
        const result = portfolioDataProvider.searchPortfolio(query);
        sessionMonitor.trackAgentMessage('current');
        return result;
      } catch (error) {
        sessionMonitor.trackError('current', 'search_portfolio');
        return errorHandler.handleLlmError(error as Error);
      }
    },
  }),
};

// Type imports from shared
import type { Education, Experience, Project, Skill } from '@portfolio/shared';
