'use client';

import { Suspense, useEffect, useState } from 'react';
import { LoadingScreen } from '@/components/loading-screen';
import { OpenToWorkBadge } from '@/components/open-to-work-badge';
import { ScrollReveal } from '@/components/scroll-reveal';
import { About } from '@/components/sections/about';
import ConnectFooter from '@/components/sections/connect-footer';
import { Hero } from '@/components/sections/hero';
import { Projects } from '@/components/sections/projects';

interface HomeWithLoadingProps {
  personalInfo: {
    name: string;
    tagline: string;
    bio: string;
    avatar: string;
  };
  skills: any[];
  projects: any[];
}

// Sections are imported statically, not with lazy(): crawlers that don't run
// JavaScript (GPTBot, ClaudeBot, PerplexityBot) only ever see the server HTML.
export function HomeWithLoading({ personalInfo, skills, projects }: HomeWithLoadingProps) {
  const [showLoading, setShowLoading] = useState(true);

  // Skip the intro for repeat visitors. Runs after hydration so the server HTML
  // always contains the page content.
  useEffect(() => {
    if (sessionStorage.getItem('hasVisited')) setShowLoading(false);
  }, []);

  const handleLoadingComplete = () => {
    sessionStorage.setItem('hasVisited', 'true');
    setShowLoading(false);
  };

  return (
    <>
      {showLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      <div>
        <OpenToWorkBadge />
        <main id="main-content">
          <Hero
            name={personalInfo.name}
            tagline={personalInfo.tagline}
            description={personalInfo.bio}
            ctaText="View My Work"
            ctaLink="#projects"
            avatar={personalInfo.avatar}
          />

          <Suspense fallback={<div className="min-h-screen" />}>
            <ScrollReveal>
              <About bio={personalInfo.bio} skills={skills} />
            </ScrollReveal>
          </Suspense>

          <Suspense fallback={<div className="min-h-screen" />}>
            <ScrollReveal>
              <Projects projects={projects} showViewAll={true} limit={6} />
            </ScrollReveal>
          </Suspense>
        </main>

        <Suspense fallback={<div className="min-h-[400px]" />}>
          <ScrollReveal>
            <ConnectFooter />
          </ScrollReveal>
        </Suspense>
      </div>
    </>
  );
}
