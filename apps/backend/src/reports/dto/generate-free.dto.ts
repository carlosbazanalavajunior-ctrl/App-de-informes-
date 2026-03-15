export class GenerateFreeDto {
  type: 'report' | 'letter';
  language: string;
  context: string;
  instructions?: string;
}

