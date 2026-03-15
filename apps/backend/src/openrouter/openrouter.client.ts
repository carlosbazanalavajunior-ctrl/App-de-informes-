import { Injectable } from '@nestjs/common';
import fetch from 'node-fetch';

type OpenRouterMessage = {
  role: 'system' | 'user' | 'assistant';
  content: string;
};

@Injectable()
export class OpenRouterClient {
  private readonly apiKey = process.env.OPENROUTER_API_KEY;
  private readonly model =
    process.env.OPENROUTER_MODEL ?? 'openai/gpt-4.1-mini';

  private readonly baseUrl = 'https://openrouter.ai/api/v1/chat/completions';

  async generateText(messages: OpenRouterMessage[]): Promise<string> {
    if (!this.apiKey) {
      throw new Error(
        'OPENROUTER_API_KEY is not set. Please configure it in your environment.',
      );
    }

    const response = await fetch(this.baseUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: this.model,
        messages,
      }),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(
        `OpenRouter request failed: ${response.status} ${response.statusText} - ${text}`,
      );
    }

    const json = (await response.json()) as any;
    const content =
      json.choices?.[0]?.message?.content ??
      json.choices?.[0]?.message?.[0]?.content;

    if (!content || typeof content !== 'string') {
      throw new Error('OpenRouter response did not contain text content');
    }

    return content;
  }
}

