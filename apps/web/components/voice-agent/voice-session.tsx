'use client';

import { RoomAudioRenderer, StartAudio } from '@livekit/components-react';
import type { PortfolioConfig } from '@portfolio/shared';
import { X } from 'lucide-react';
import { useCallback, useEffect } from 'react';
import { SessionProvider, useSession } from '@/components/app/session-provider';
import { SessionView } from '@/components/app/session-view';
import { Toaster } from '@/components/livekit/toaster';
import { Button } from '@/components/ui/button';

export interface VoiceSessionProps {
  portfolioData: PortfolioConfig;
  onClose: () => void;
}

const APP_CONFIG = {
  startButtonText: 'Start Conversation',
  agentName: 'portfolio-assistant',
  isPreConnectBufferEnabled: true,
  supportsChatInput: true,
  supportsVideoInput: false,
  sandboxId: undefined,
} as any;

function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <Button variant="ghost" onClick={onClick} aria-label="Close voice assistant">
      <X className="h-4 w-4" />
    </Button>
  );
}

function SessionModal({ onClose }: { onClose: () => void }) {
  const { startSession } = useSession();

  useEffect(() => {
    startSession();
  }, [startSession]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <button
        type="button"
        aria-label="Close voice assistant"
        className="absolute inset-0 cursor-default bg-black/50"
        onClick={onClose}
      />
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

/**
 * The heavy half of the voice assistant. Everything that touches LiveKit lives
 * here so it only enters the bundle when the visitor actually opens the
 * assistant — importing it statically cost every route several MB.
 */
export function VoiceSession({ portfolioData, onClose }: VoiceSessionProps) {
  const handleClose = useCallback(() => onClose(), [onClose]);

  return (
    <SessionProvider appConfig={APP_CONFIG}>
      <SessionModal onClose={handleClose} />
    </SessionProvider>
  );
}

export default VoiceSession;
