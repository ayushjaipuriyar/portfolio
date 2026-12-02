// Portfolio Data
// Single source of truth for all portfolio data

import type { PortfolioConfig } from './types/index';

const portfolioConfig: PortfolioConfig = {
  personal: {
    name: 'Ayush Jaipuriyar',
    tagline: 'Full Stack Software Engineer',
    bio: 'Full stack / backend engineer building multi-tenant, AI-powered products — Express and PostgreSQL services, React Native clients, and Cloudflare Workers at the edge. Currently at Seabuddy, shipping a maritime crew platform used by 3,000 seafarers across 33 shipping companies, from RAG-based document search to a chat system built for ship-scoped communities. Previously cut API latency 45% and automated deployments from ~2 hours to ~10 minutes at Healthtrip.',
    avatar: '/images/avatar.jpg',
    email: 'ayushjaipuriyar21@gmail.com',
    social: {
      github: 'https://github.com/ayushjaipuriyar',
      linkedin: 'https://linkedin.com/in/ayushjaipuriyar',
      twitter: '',
      meetingLink: 'https://cal.com/ayushjaipuriyar/15min',
      resumeLink: '/api/resume',
    },
  },

  skills: [
    // Frontend
    { name: 'React', category: 'frontend', icon: 'react' },
    { name: 'Next.js', category: 'frontend', icon: 'nextjs' },
    { name: 'Redux', category: 'frontend', icon: 'redux' },
    { name: 'React Native', category: 'frontend', icon: 'react' },
    { name: 'Expo', category: 'frontend', icon: 'react' },
    { name: 'TypeScript', category: 'frontend', icon: 'typescript' },
    { name: 'JavaScript', category: 'frontend', icon: 'javascript' },

    // Backend
    { name: 'Node.js', category: 'backend', icon: 'nodejs' },
    { name: 'NestJS', category: 'backend', icon: 'nestjs' },
    { name: 'Express', category: 'backend', icon: 'express' },
    { name: 'Hono', category: 'backend', icon: 'nodejs' },
    { name: 'Python', category: 'backend', icon: 'python' },
    { name: 'Flask', category: 'backend', icon: 'flask' },
    { name: 'Django', category: 'backend', icon: 'django' },
    { name: 'Java', category: 'backend', icon: 'java' },
    { name: 'Go', category: 'backend', icon: 'go' },
    { name: 'C/C++', category: 'backend', icon: 'cplusplus' },
    { name: 'PHP', category: 'backend', icon: 'php' },

    // Databases
    { name: 'PostgreSQL', category: 'tools', icon: 'postgresql' },
    { name: 'MySQL', category: 'tools', icon: 'mysql' },
    { name: 'MongoDB', category: 'tools', icon: 'mongodb' },
    { name: 'Redis', category: 'tools', icon: 'redis' },
    { name: 'Firebase', category: 'tools', icon: 'firebase' },
    { name: 'Elasticsearch', category: 'tools', icon: 'elasticsearch' },
    { name: 'BigQuery', category: 'tools', icon: 'googlecloud' },

    // DevOps & Cloud
    { name: 'AWS', category: 'tools', icon: 'amazonwebservices' },
    { name: 'GCP', category: 'tools', icon: 'googlecloud' },
    { name: 'Cloudflare', category: 'tools', icon: 'cloudflare' },
    { name: 'Docker', category: 'tools', icon: 'docker' },
    { name: 'Kubernetes', category: 'tools', icon: 'kubernetes' },
    { name: 'Terraform', category: 'tools', icon: 'terraform' },
    { name: 'GitHub Actions', category: 'tools', icon: 'githubactions' },
    { name: 'Jenkins', category: 'tools', icon: 'jenkins' },
    { name: 'BullMQ', category: 'tools', icon: 'nodejs' },
    { name: 'Prometheus', category: 'tools', icon: 'prometheus' },
    { name: 'Grafana', category: 'tools', icon: 'grafana' },
  ],

  education: [
    {
      id: 'edu-1',
      institution: 'University of Glasgow',
      degree: 'M.Sc.',
      field: 'Computer Science',
      location: 'Glasgow, UK',
      startDate: '2024-09',
      endDate: '2025-12',
      current: false,
      description:
        "Pursuing Master's degree in Computer Science with focus on distributed systems, cloud computing, and machine learning.",
      achievements: [
        'Specialized in advanced distributed systems and microservices architecture',
        'Research on ML-based network traffic detection in Open RAN systems',
        'Built ML pipeline on Near-RT RIC with xApps achieving 67-73% accuracy and F1 up to 76%',
      ],
    },
    {
      id: 'edu-2',
      institution: 'Manipal University Jaipur',
      degree: 'B.Tech.',
      field: 'Information Technology',
      location: 'Jaipur, India',
      startDate: '2020-06',
      endDate: '2024-06',
      description:
        'Bachelor of Technology in Information Technology with focus on software engineering and distributed systems.',
      achievements: [
        "Published research paper on 'A Lossless Image Encryption Technique using Chaotic Map and DNA Encoding' in Multimedia Tools and Applications (Apr. 2025)",
        'Developed multiple open-source projects including Linux utilities and automation tools',
      ],
    },
  ],

  experience: [
    {
      id: 'exp-1',
      company: 'Seabuddy',
      position: 'Full Stack Software Developer',
      location: 'Singapore',
      startDate: '2026-02',
      endDate: '',
      current: true,
      description:
        'Full Stack / Backend Engineer on a multi-tenant, AI-powered maritime crew wellbeing and ship-management platform — Expo/React Native client, Express/PostgreSQL backend, React admin console and Cloudflare Workers edge services, serving 3,000 seafarers across 33 shipping companies.',
      achievements: [
        'Designed REST APIs on Node.js, Express and PostgreSQL serving 10,000+ daily requests, and cut API latency 56% (320ms → 140ms) with query and index optimisation',
        'Made the platform multi-tenant: data isolation enforced across PostgreSQL, Cloudflare R2 and KV so no customer’s records cross tenants',
        'Built DocuChat, a RAG-based document assistant on Cloudflare AutoRAG, Workers and Hono — document ingestion, chunking and retrieval pipelines for LLM-backed querying',
        'Built event-driven async pipelines on Cloudflare Queues for PDF processing, keeping long-running work off the request path',
        'Fixed a notification write explosion: duplicate notifications were being created for the same event, and the table had grown to 9.4M rows (9.5GB, peaking at 2.36M inserts/month). Removed the duplicate creation, redesigned the read-tracking path so unread counts no longer require expensive counting queries, and bounded fan-out (200-recipient push cap)',
        'Rebuilt chat from scratch for ship-scoped communities: rooms, reactions, read receipts, and presence on Redis with a 45s TTL instead of per-socket state. Scaled Socket.IO with the Redis adapter to 200+ concurrent users under 200ms, and diagnosed a silent SSE outage caused by edge 30s stream termination',
        'Built the social feed (media carousels, threaded comments, likes, saves) with a SQL ranking engine over engagement, dwell quality, and author diversity, and session-cursor pagination so ranked feeds stay stable under concurrent inserts. Chose in-database scoring over an ML service to keep latency and infra cost low at this scale',
        'Designed a server-side AI layer: a provider router over OpenAI, Azure, and Cloudflare with a circuit breaker and per-call cost tracking, so a provider outage degrades instead of failing requests, plus an 18-check moderation pipeline with per-tenant limits',
        'Shipped a standalone Better Auth service on Cloudflare D1 (OAuth/OIDC, passkeys, TOTP, magic links, Turnstile) with a transparent bcrypt → scrypt rehash on next login, so no forced password resets',
        'Shipped product surfaces end to end: a survey product (targeting rules, 15 answer types, scheduling, per-question analytics), the full event lifecycle (approvals, rosters, attendance, tenant-scoped analytics), the coin/points economy with leaderboards, and wellbeing features (mood tracking, helpline surfacing, OPM/MBTI assessments, an operator risk view)',
        'Instrumented event tracking across the platform, capturing 50,000+ daily events for analytics and product dashboards',
        'Optimised the mobile app for weak connectivity: FlashList recycling, client-side WebP compression, presigned direct-to-storage uploads, and CDN-warmed thumbnails — serving 1,000+ users across iOS and Android',
        'Established team engineering standards (Conventional Commits, semantic-release, a fingerprint-gated EAS pipeline that blocks OTA publishes on a runtime fingerprint mismatch) and wrote the PRDs, a REST API audit, and architecture research for chat, presence/read performance, and feed design',
      ],
      technologies: [
        'React Native',
        'Expo',
        'Node.js',
        'Express',
        'Cloudflare Workers',
        'Hono',
        'R2',
        'KV',
        'Queues',
        'AutoRAG',
        'D1',
        'PostgreSQL',
        'Redis',
        'BullMQ',
        'Socket.IO',
      ],
    },
    {
      id: 'exp-2',
      company: 'Healthtrip',
      position: 'Full Stack Software Engineer',
      location: 'Noida, India',
      startDate: '2024-01',
      endDate: '2024-09',
      current: false,
      description:
        'Full-stack engineer building scalable healthcare platform solutions with microservices architecture.',
      achievements: [
        'Increased API throughput 75% (120→210 RPS) by migrating PHP monolith to NestJS microservices',
        'Engineered REST/GraphQL/WebSocket APIs for 8,000+ DAU, reducing response times 45% (220ms→120ms)',
        'Implemented Redis caching, reducing DB reads 70% & read latency 90% (300ms→30ms)',
        'Spearheaded Elasticsearch integration, accelerating search throughput 60% (50→80 results/sec)',
        'Automated CI/CD (GitHub Actions, Docker, AWS, Cloudflare), reducing deployment cycle ~90% & page load 50%',
      ],
      technologies: [
        'NestJS',
        'Node.js',
        'PostgreSQL',
        'Redis',
        'Elasticsearch',
        'Docker',
        'Kubernetes',
        'AWS',
        'GitHub Actions',
      ],
    },
    {
      id: 'exp-3',
      company: 'AST Consulting',
      position: 'Software Developer',
      location: 'New Delhi, India',
      startDate: '2023-06',
      endDate: '2023-12',
      current: false,
      description:
        'Led full-stack development for a SaaS platform powering AI-driven social media automation.',
      achievements: [
        'Launched a GenAI SaaS platform for social media content generation (React, NestJS, MongoDB), onboarding 200+ users within 3 months and supporting 50+ concurrent content generation requests',
        'Engineered REST and GraphQL APIs in NestJS integrating OpenAI GPT models, with retry logic and token-budget management, achieving <500ms median response time under production load',
        'Integrated Stripe and Chargebee subscription billing, adopted by 25% of users within launch quarter, and automated Telegram bot notification workflows',
        'Optimized MongoDB aggregation queries and caching layers, reducing latency from 320ms to 180ms (44%) for data-heavy analytics dashboards',
        'Provisioned AWS infrastructure with GitHub Actions CI/CD and CloudFront CDN, reducing image load times by 50%, accelerating deployments by 40%, and sustaining 95%+ uptime',
      ],
      technologies: [
        'NestJS',
        'React',
        'MongoDB',
        'OpenAI',
        'Stripe',
        'AWS',
        'Docker',
        'GitHub Actions',
      ],
    },
    {
      id: 'exp-4',
      company: 'Microsoft',
      position: "Mentee at Engage'22",
      location: 'Remote',
      startDate: '2022-05',
      endDate: '2022-07',
      description:
        "Built a full-stack movie recommendation system as part of Microsoft's Engage mentorship program.",
      achievements: [
        'Built a recommendation system using Python to predict movies that users may be interested in based on their past movie ratings',
        'Obtained the dataset for the project from MovieLens for training the recommendation algorithm',
        'Programmed an interactive web page using ReactJS to acquire movie ratings from users and exhibit the recommended movies',
        'Utilized Python as the backend programming language with designated endpoints for receiving and transmitting requests for getting recommended movies and submitting movie ratings',
      ],
      technologies: ['Python', 'ReactJS', 'Machine Learning', 'MovieLens', 'REST API'],
    },
  ],

  projects: [
    {
      id: 'project-0',
      title: 'ConvoDeck — Self-Hosted WhatsApp + AI Platform',
      description:
        "Built a license-based WhatsApp Business + AI platform that deploys into the customer's own Cloudflare account with one command (npx convodeck init): a Hono Worker with Meta webhook signature verification, two-way inbox, queue-driven AI replies and fan-out, and cron health/license checks, plus a React 19 dashboard served as Worker static assets. Meta bills the customer directly, so the platform takes 0% markup.",
      image: '/images/projects/default.webp',
      technologies: [
        'TypeScript',
        'Cloudflare Workers',
        'Hono',
        'D1',
        'Queues',
        'R2',
        'React 19',
        'Vite',
        'WhatsApp Cloud API',
      ],
      liveUrl: 'https://convodeck.ayushjaipuriyar.com',
      featured: true,
    },
    {
      id: 'project-1',
      title: 'LeetCode MCP Server',
      description:
        'Developed an MCP server with 15+ tools and 5 endpoints, delivering median responses <150ms and real-time submission streaming that cut manual testing overhead 80%.',
      image: '/images/projects/leetcode-mcp.jpg',
      technologies: ['Node.js', 'TypeScript', 'Express', 'WebSocket'],
      githubUrl: 'https://github.com/ayushjaipuriyar/leetcode-mcpserver',
      featured: true,
    },
    {
      id: 'project-2',
      title: 'Near-RT RIC ML-based Malicious Traffic Detection',
      description:
        'Built an ML pipeline on Near-RT RIC with xApps for real-time traffic analysis. Classifiers achieved 67-73% accuracy and F1 up to 76% for detecting malicious network traffic.',
      image: '/images/projects/ric-xapps.jpg',
      technologies: ['Python', 'PyTorch', 'Open RAN', 'Machine Learning'],
      githubUrl: 'https://github.com/ayushjaipuriyar/ric-xapps-malicious-detection',
      featured: true,
    },
    {
      id: 'project-3',
      title: 'Segmentor - M3U8 Stream Downloader',
      description:
        'Created a Python CLI to download 100+ .m3u8 segments in parallel and assemble streams via ffmpeg in ≤60s, improving throughput 10x and reliability ~70%.',
      image: '/images/projects/segmentor.jpg',
      technologies: ['Python', 'ffmpeg', 'tkinter', 'Async I/O'],
      githubUrl: 'https://github.com/ayushjaipuriyar/animepahe-dl',
      featured: true,
    },
    {
      id: 'project-4',
      title: 'Vantage-14are05 Linux Utility',
      description:
        'Produced a Linux utility exposing ACPI performance and battery tuning controls with profile switching, reducing battery discharge 20-30% and attracting community contributions.',
      image: '/images/projects/vantage.jpg',
      technologies: ['Linux', 'ACPI', 'Bash', 'System Programming'],
      githubUrl: 'https://github.com/ayushjaipuriyar/vantage-14are05',
      featured: false,
    },
    {
      id: 'project-5',
      title: 'Partner Self-Serve Platform',
      description:
        'Built a self-serve partner platform with Kong API Gateway, OAuth2, and Redis, automating onboarding from 4 days to 10 minutes and increasing partner acquisition by 60%.',
      image: '/images/projects/partner-platform.jpg',
      technologies: ['NestJS', 'Kong', 'OAuth2', 'Redis', 'Docker'],
      featured: false,
    },
    {
      id: 'project-6',
      title: 'Multilingual Translation System',
      description:
        'Engineered a fault-tolerant backend translation system supporting 9 languages and 5,000+ entries/day, delivering 100% uptime and boosting global engagement by 70%.',
      image: '/images/projects/translation.jpg',
      technologies: ['NestJS', 'Redis', 'Elasticsearch', 'Microservices'],
      featured: false,
    },
  ],

  seo: {
    title: 'Ayush Jaipuriyar | Full Stack Software Engineer',
    description:
      'Portfolio of Ayush Jaipuriyar - Full Stack Software Engineer specializing in scalable distributed systems, microservices, and cloud infrastructure. Experienced with React, NestJS, AWS, Docker, and Kubernetes.',
    keywords: [
      'software engineer',
      'full stack developer',
      'backend engineer',
      'distributed systems',
      'microservices',
      'react developer',
      'nestjs',
      'nodejs',
      'typescript',
      'aws',
      'docker',
      'kubernetes',
      'devops',
      'portfolio',
      'ayush jaipuriyar',
    ],
    ogImage: '/images/og-image.jpg',
  },
};

export default portfolioConfig;
