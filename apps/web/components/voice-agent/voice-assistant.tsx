'use client';

import { RoomAudioRenderer, StartAudio } from '@livekit/components-react';
import type { PortfolioConfig } from '@portfolio/shared';
import { Mic, X } from 'lucide-react';
import { useCallback, useState } from 'react';
import { SessionProvider, useSession } from '@/components/app/session-provider';
import { SessionView } from '@/components/app/session-view';
import { Toaster } from '@/components/livekit/toaster';
import { Button } from '@/components/ui/button';

export interface VoiceAssistantProps {
  portfolioData: PortfolioConfig;
  className?: string;
}

const APP_CONFIG = {
  startButtonText: 'Start Conversation',
  agentName: 'portfolio-assistant',
  isPreConnectBufferEnabled: true,
  supportsChatInput: true,
  supportsVideoInput: false,
  sandboxId: undefined,
} as any;

function FloatingMicButton({ onOpen }: { onOpen: () => void }) {
  const { startSession } = useSession();

  const handleClick = useCallback(() => {
    onOpen();
    startSession();
  }, [onOpen, startSession]);

  return (
    <Button
      onClick={handleClick}
      size="lg"
      className="fixed bottom-4 right-4 z-50 h-12 w-12 touch-manipulation rounded-full shadow-lg transition-shadow hover:shadow-xl md:bottom-6 md:right-6 md:h-14 md:w-14"
      aria-label="Open voice assistant"
    >
      <Mic className="h-5 w-5 md:h-6 md:w-6" />
    </Button>
  );
}

function ModalContent({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <section className="relative z-10 mx-4 h-[85vh] w-[95vw] max-w-[95vw] overflow-hidden rounded-lg bg-background shadow-lg sm:mx-auto sm:w-auto sm:max-w-3xl">
        <div className="absolute right-3 top-3 z-20">
          <CloseButton onClick={onClose} />
        </div>

        <div className="h-full w-full">
          <SessionView appConfig={APP_CONFIG} onDisconnect={onClose} />
        </div>

        <StartAudio label="Enable Audio" />
        <RoomAudioRenderer />
        <Toaster />
      </section>
    </div>
  );
}

function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <Button variant="ghost" onClick={onClick} aria-label="Close voice assistant">
      <X className="h-4 w-4" />
    </Button>
  );
}

export function VoiceAssistant({ portfolioData }: VoiceAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = useCallback(() => setIsOpen(true), []);
  const handleClose = useCallback(() => setIsOpen(false), []);

  return (
    <SessionProvider appConfig={APP_CONFIG}>
      <FloatingMicButton onOpen={handleOpen} />
      {isOpen && <ModalContent onClose={handleClose} />}
    </SessionProvider>
  );
}

export default VoiceAssistant;
