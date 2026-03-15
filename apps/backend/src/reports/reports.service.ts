import { Injectable } from '@nestjs/common';
import { OpenRouterClient } from '../openrouter/openrouter.client';
import { GenerateFreeDto } from './dto/generate-free.dto';

@Injectable()
export class ReportsService {
  constructor(private readonly openRouter: OpenRouterClient) {}

  async generateFree(dto: GenerateFreeDto) {
    const { type, language, context, instructions } = dto;

    const messages = [
      {
        role: 'system' as const,
        content: `You are an assistant that writes high-quality academic ${
          type === 'report' ? 'reports' : 'letters'
        } in ${language}. Use clear, formal, and concise language.`,
      },
      {
        role: 'user' as const,
        content: [
          `Context: ${context}`,
          instructions ? `Instructions: ${instructions}` : null,
        ]
          .filter(Boolean)
          .join('\n'),
      },
    ];

    const content = await this.openRouter.generateText(messages);

    // En el futuro aquí se podría persistir GeneratedReport en base de datos.
    return {
      id: crypto.randomUUID(),
      content,
      createdAt: new Date().toISOString(),
    };
  }
}

