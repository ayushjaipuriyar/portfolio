// Session monitoring and metrics

import { logger } from './logger';

export interface SessionMetrics {
  sessionId: string;
  roomName: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  messageCount: number;
  userMessageCount: number;
  agentMessageCount: number;
  status: string;
  errorCount: number;
  apiUsage: {
    stt: { requests: number; audioSeconds: number; estimatedCost: number };
    llm: {
      requests: number;
      inputTokens: number;
      outputTokens: number;
      totalTokens: number;
      estimatedCost: number;
    };
    tts: { requests: number; characters: number; estimatedCost: number };
    total: { estimatedCost: number };
  };
}

class SessionMonitor {
  private sessions: Map<string, SessionMetrics> = new Map();
  private errorMetrics: Map<string, { count: number; lastOccurrence: string }> = new Map();

  startSession(sessionId: string, roomName: string): void {
    const metrics: SessionMetrics = {
      sessionId,
      roomName,
      startTime: new Date(),
      messageCount: 0,
      userMessageCount: 0,
      agentMessageCount: 0,
      status: 'active',
      errorCount: 0,
      apiUsage: {
        stt: { requests: 0, audioSeconds: 0, estimatedCost: 0 },
        llm: { requests: 0, inputTokens: 0, outputTokens: 0, totalTokens: 0, estimatedCost: 0 },
        tts: { requests: 0, characters: 0, estimatedCost: 0 },
        total: { estimatedCost: 0 },
      },
    };
    this.sessions.set(sessionId, metrics);
    logger.info('Session started', {
      sessionId,
      roomName,
      timestamp: metrics.startTime.toISOString(),
    });
  }

  endSession(sessionId: string, status: string = 'completed'): void {
    const metrics = this.sessions.get(sessionId);
    if (!metrics) {
      logger.warn('Attempted to end non-existent session', { sessionId });
      return;
    }
    metrics.endTime = new Date();
    metrics.duration = metrics.endTime.getTime() - metrics.startTime.getTime();
    metrics.status = status;

    logger.info('Session ended', {
      sessionId,
      roomName: metrics.roomName,
      duration: metrics.duration,
      messageCount: metrics.messageCount,
      status,
      apiUsage: metrics.apiUsage,
      timestamp: metrics.endTime.toISOString(),
    });

    this.logSessionSummary(metrics);
  }

  trackUserMessage(sessionId: string): void {
    const metrics = this.sessions.get(sessionId);
    if (metrics) {
      metrics.messageCount++;
      metrics.userMessageCount++;
    }
  }

  trackAgentMessage(sessionId: string): void {
    const metrics = this.sessions.get(sessionId);
    if (metrics) {
      metrics.messageCount++;
      metrics.agentMessageCount++;
    }
  }

  trackSttUsage(sessionId: string, audioSeconds: number): void {
    const metrics = this.sessions.get(sessionId);
    if (!metrics) return;

    metrics.apiUsage.stt.requests++;
    metrics.apiUsage.stt.audioSeconds += audioSeconds;
    const cost = audioSeconds * 0.00025;
    metrics.apiUsage.stt.estimatedCost += cost;
    metrics.apiUsage.total.estimatedCost += cost;

    logger.debug('STT usage tracked', { sessionId, audioSeconds, cost });
  }

  trackLlmUsage(sessionId: string, inputTokens: number, outputTokens: number): void {
    const metrics = this.sessions.get(sessionId);
    if (!metrics) return;

    metrics.apiUsage.llm.requests++;
    metrics.apiUsage.llm.inputTokens += inputTokens;
    metrics.apiUsage.llm.outputTokens += outputTokens;
    metrics.apiUsage.llm.totalTokens += inputTokens + outputTokens;

    const inputCost = (inputTokens / 1_000_000) * 0.15;
    const outputCost = (outputTokens / 1_000_000) * 0.6;
    const totalCost = inputCost + outputCost;
    metrics.apiUsage.llm.estimatedCost += totalCost;
    metrics.apiUsage.total.estimatedCost += totalCost;

    logger.debug('LLM usage tracked', { sessionId, inputTokens, outputTokens, cost: totalCost });
  }

  trackTtsUsage(sessionId: string, characters: number): void {
    const metrics = this.sessions.get(sessionId);
    if (!metrics) return;

    metrics.apiUsage.tts.requests++;
    metrics.apiUsage.tts.characters += characters;
    const cost = (characters / 1000) * 0.015;
    metrics.apiUsage.tts.estimatedCost += cost;
    metrics.apiUsage.total.estimatedCost += cost;

    logger.debug('TTS usage tracked', { sessionId, characters, cost });
  }

  trackError(sessionId: string, errorType: string): void {
    const metrics = this.sessions.get(sessionId);
    if (metrics) {
      metrics.errorCount++;
    }

    const errorMetric = this.errorMetrics.get(errorType);
    if (errorMetric) {
      errorMetric.count++;
      errorMetric.lastOccurrence = new Date().toISOString();
    } else {
      this.errorMetrics.set(errorType, {
        count: 1,
        lastOccurrence: new Date().toISOString(),
      });
    }

    logger.warn('Error tracked', { sessionId, errorType });
  }

  private logSessionSummary(metrics: SessionMetrics): void {
    const durationMinutes = metrics.duration ? metrics.duration / 1000 / 60 : 'N/A';
    logger.info('Session summary', {
      sessionId: metrics.sessionId,
      roomName: metrics.roomName,
      duration: metrics.duration,
      durationMinutes: `${durationMinutes} minutes`,
      messages: {
        total: metrics.messageCount,
        user: metrics.userMessageCount,
        agent: metrics.agentMessageCount,
      },
      apiUsage: metrics.apiUsage,
      errors: metrics.errorCount,
      status: metrics.status,
    });
  }
}

export const sessionMonitor = new SessionMonitor();
