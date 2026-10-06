'use client';

import type { PortfolioConfig } from '@portfolio/shared';
import { Mic } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useCallback, useState } from 'react';
import { Button } from '@/components/ui/button';

export interface VoiceAssistantProps {
  portfolioData: PortfolioConfig;
  className?: string;
}

// Loaded on demand. The LiveKit client and its React components are several MB
// of JS, so they must not be part of the initial bundle for every page.
const VoiceSession = dynamic(
  () => import('@/components/voice-agent/voice-session').then((mod) => mod.VoiceSession),
  { ssr: false }
);

/**
 * Lightweight entry point for the voice assistant: a floating mic that pulls in
 * the LiveKit session stack only once the visitor asks for a conversation.
 */
export function VoiceAssistant({ portfolioData }: VoiceAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = useCallback(() => setIsOpen(true), []);
  const handleClose = useCallback(() => setIsOpen(false), []);

  return (
    <>
      <Button
        onClick={handleOpen}
        size="lg"
        className="fixed bottom-4 right-4 z-50 h-12 w-12 touch-manipulation rounded-full shadow-lg transition-shadow hover:shadow-xl md:bottom-6 md:right-6 md:h-14 md:w-14"
        aria-label="Open voice assistant"
      >
        <Mic className="h-5 w-5 md:h-6 md:w-6" />
      </Button>

      {isOpen && <VoiceSession portfolioData={portfolioData} onClose={handleClose} />}
    </>
  );
}

export default VoiceAssistant;
