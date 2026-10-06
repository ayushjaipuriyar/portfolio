// Voice Agent Entry Point

import { fileURLToPath } from 'node:url';
import {
  cli,
  defineAgent,
  inference,
  type JobContext,
  type JobProcess,
  ServerOptions,
  voice,
} from '@livekit/agents';
import * as silero from '@livekit/agents-plugin-silero';
import { PortfolioAssistant } from './agent';
import { configManager } from './config';
import { errorHandler } from './error-handler';
import { logger } from './logger';
import { sessionMonitor } from './session-monitor';

// Validate configuration
configManager.validate();

export default defineAgent({
  prewarm: async (proc: JobProcess) => {
    logger.info('Prewarming agent - loading Silero VAD model');
    proc.userData.vad = await silero.VAD.load();
  },

  entry: async (ctx: JobContext) => {
    const sessionId = ctx.room.name ?? 'unknown';
    sessionMonitor.startSession(sessionId, ctx.room.name ?? 'unknown');

    logger.info('Agent entry triggered', { room: ctx.room.name });

    try {
      const vad = ctx.proc.userData.vad as silero.VAD;

      const session = new voice.AgentSession({
        vad,
        stt: new inference.STT({
          model: 'deepgram/flux-general',
          language: 'en',
        }),
        llm: new inference.LLM({
          model: process.env.GEMINI_MODEL || 'google/gemini-2.0-flash-lite',
        }),
        tts: new inference.TTS({
          model: 'deepgram/aura-asteria-en',
        }),
      });

      await session.start({
        agent: new PortfolioAssistant(sessionId),
        room: ctx.room,
      });

      await ctx.connect();
      logger.info('Successfully connected to room', { room: ctx.room.name });

      // Add shutdown callback
      ctx.addShutdownCallback(async () => {
        logger.info('Shutting down agent', { room: ctx.room.name });
        sessionMonitor.endSession(sessionId, 'completed');
      });
    } catch (error) {
      logger.error('Failed to start agent', { error: (error as Error).message });
      sessionMonitor.trackError(sessionId, 'session_start');
      errorHandler.handleConnectionError(error as Error);
    }
  },
});

// Run the agent
const agentPath = fileURLToPath(import.meta.url);
cli.runApp(new ServerOptions({ agent: agentPath, agentName: 'portfolio-agent' }));
