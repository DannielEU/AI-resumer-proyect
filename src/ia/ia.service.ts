import { Injectable } from '@nestjs/common';
import { Anthropic } from '@anthropic-ai/sdk';
import { QuestionIaDto } from './dto/question-ia.dto';

@Injectable()
export class IaService {
      private client: Anthropic;

  constructor() {
    this.client = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });
  }

  async ask(QuestionIaDto: QuestionIaDto): Promise<string> {
    const message = await this.client.messages.create({
      model: 'claude-sonnet-4-5-20250929', 
      max_tokens: 1024,
      messages: [
        { role: 'user', content: QuestionIaDto.texto },
      ],
    });

    const block = message.content[0];
    return block.type === 'text' ? block.text : '';
  }
}
