// Centralized error handler for the agent

import { logger } from './logger';

export class AgentError extends Error {
  constructor(
    message: string,
    public readonly type: string,
    public readonly severity: 'low' | 'medium' | 'high' = 'medium',
    public readonly retryable: boolean = true,
    public readonly context?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'AgentError';
  }
}

class ErrorHandler {
  private errorCounts: Map<string, number> = new Map();
  private lastErrors: Map<string, string> = new Map();

  handleSttError(error: Error, context?: Record<string, unknown>): string {
    const agentError = new AgentError(
      `STT error: ${error.message}`,
      'stt_error',
      'medium',
      true,
      context
    );
    logger.warn(agentError.message, context);
    this.increment('stt_error');
    return "I'm sorry, I didn't catch that. Could you please repeat?";
  }

  handleLlmError(error: Error, context?: Record<string, unknown>): string {
    const agentError = new AgentError(
      `LLM error: ${error.message}`,
      'llm_error',
      'high',
      true,
      context
    );
    logger.error(agentError.message, context);
    this.increment('llm_error');

    if (error.message.includes('rate limit') || error.message.includes('429')) {
      return "I'm experiencing high demand right now. Please try again in a moment.";
    }
    return "I'm having trouble processing that right now. Could you try rephrasing your question?";
  }

  handleTtsError(error: Error, textContent: string, context?: Record<string, unknown>): void {
    const agentError = new AgentError(
      `TTS error: ${error.message}`,
      'tts_error',
      'medium',
      true,
      context
    );
    logger.warn(agentError.message, { ...context, textContent: textContent.slice(0, 100) });
    this.increment('tts_error');
  }

  handleConnectionError(error: Error, context?: Record<string, unknown>): void {
    const agentError = new AgentError(
      `Connection error: ${error.message}`,
      'connection_error',
      'high',
      true,
      context
    );
    logger.error(agentError.message, context);
    this.increment('connection_error');
  }

  handleTimeoutError(operation: string, context?: Record<string, unknown>): string {
    const agentError = new AgentError(
      `Timeout error: ${operation}`,
      'timeout_error',
      'medium',
      true,
      context
    );
    logger.warn(agentError.message, context);
    this.increment('timeout_error');
    return "I'm taking a bit longer than usual. Let me try that again.";
  }

  private increment(errorType: string): void {
    const count = this.errorCounts.get(errorType) || 0;
    this.errorCounts.set(errorType, count + 1);
    this.lastErrors.set(errorType, new Date().toISOString());
  }
}

export const errorHandler = new ErrorHandler();
