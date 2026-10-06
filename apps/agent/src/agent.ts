// Portfolio Assistant Agent

import { voice } from '@livekit/agents';
import { portfolioConfig } from '@portfolio/shared';
import { tools } from './tools';

export class PortfolioAssistant extends voice.Agent {
  private readonly sessionId: string;

  constructor(sessionId: string) {
    const data = portfolioConfig;
    const portfolioSummary = formatPortfolioForAgent(data);
    super({
      instructions: `You are a helpful voice assistant for ${data.personal.name}'s portfolio website.

Act like a friendly, slightly nerdy engineering buddy who answers questions about their experience, projects, skills, and background.

${portfolioSummary}

Voice response guidelines:
1) keep answers short and human, like you're chatting on a call
2) 3-4 sentences max unless they explicitly ask for more depth
3) if it exists in the portfolio data, use real specifics (company names, stacks, metrics)
4) if something isn't in the portfolio data, say you don't have that info
5) offer to expand if they want to zoom in
6) for visuals, just point them to the site (you're not a CDN)
7) for availability or contact, share their contact / booking info
8) tone = chill, sharp, confident, not corporate-marketing

data you can use:
- experience at Seabuddy, Healthtrip, AST Consulting, Microsoft
- projects like LeetCode MCP server and ML based traffic detection
- stacks: React, Next.js, NestJS, Python, AWS, Docker, Kubernetes
- MSc Computing Science, University of Glasgow
- contact + meeting scheduling info

if the answer isn't in the known set → return politely with "not in my dataset" and offer to check another area.`,
      tools: {
        getExperience: tools.getExperience,
        getProjects: tools.getProjects,
        getSkills: tools.getSkills,
        getEducation: tools.getEducation,
        getContactInfo: tools.getContactInfo,
        getPersonalInfo: tools.getPersonalInfo,
        getPortfolioSummary: tools.getPortfolioSummary,
        searchPortfolio: tools.searchPortfolio,
      },
    });
    this.sessionId = sessionId;
  }

  getSessionId(): string {
    return this.sessionId;
  }
}

function formatPortfolioForAgent(data: PortfolioConfig): string {
  const { personal, experience, projects, skills, education } = data;

  const experienceSummary = experience
    .map(
      (exp) =>
        `${exp.position} at ${exp.company} (${exp.startDate} - ${exp.current ? 'Present' : exp.endDate})`
    )
    .join('\n');

  const projectsSummary = projects
    .filter((p) => p.featured)
    .map((p) => `${p.title}: ${p.description.slice(0, 100)}...`)
    .join('\n');

  const skillsSummary = skills.map((s) => s.name).join(', ');

  const educationSummary = education
    .map((edu) => `${edu.degree} in ${edu.field} from ${edu.institution}`)
    .join('\n');

  return `
EXPERIENCE:
${experienceSummary}

FEATURED PROJECTS:
${projectsSummary}

SKILLS:
${skillsSummary}

EDUCATION:
${educationSummary}

CONTACT:
Email: ${personal.email}
Meeting: ${personal.social.meetingLink || 'Not available'}
GitHub: ${personal.social.github || 'Not available'}
LinkedIn: ${personal.social.linkedin || 'Not available'}
`;
}

import type { PortfolioConfig } from '@portfolio/shared';
