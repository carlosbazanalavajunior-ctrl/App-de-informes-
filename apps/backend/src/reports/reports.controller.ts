import { Body, Controller, HttpException, Post } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { GenerateFreeDto } from './dto/generate-free.dto';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Post('generate-free')
  async generateFree(@Body() dto: GenerateFreeDto) {
    try {
      const report = await this.reportsService.generateFree(dto);
      return { data: report, error: null };
    } catch (error: any) {
      throw new HttpException(
        {
          data: null,
          error: {
            message:
              error?.message ??
              'Error al generar el texto con el servicio de IA.',
          },
        },
        500,
      );
    }
  }
}

