// Configuration for the voice agent
import { config as dotenvConfig } from 'dotenv';
import { z } from 'zod';

// Load environment variables
dotenvConfig({ path: '.env.local' });
dotenvConfig({ path: '.env' });

const envSchema = z.object({
  LIVEKIT_API_KEY: z.string().min(1),
  LIVEKIT_API_SECRET: z.string().min(1),
  LIVEKIT_URL: z.string().url(),
  GEMINI_MODEL: z.string().default('google/gemini-2.0-flash-lite'),
  ASSEMBLYAI_API_KEY: z.string().optional(),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
  PORT: z.coerce.number().default(3001),
});

export type Config = z.infer<typeof envSchema>;

class ConfigManager {
  private config: Config | null = null;

  load(): Config {
    const result = envSchema.safeParse(process.env);

    if (!result.success) {
      console.error('Invalid environment variables:', result.error.format());
      throw new Error(
        `Missing required environment variables: ${result.error.issues.map((i) => i.path.join('.')).join(', ')}`
      );
    }

    this.config = result.data;
    return this.config;
  }

  get(): Config {
    if (!this.config) {
      return this.load();
    }
    return this.config;
  }

  validate(): void {
    this.load();
    console.log('Configuration validated successfully');
  }
}

export const configManager = new ConfigManager();
export const config = configManager.get();
