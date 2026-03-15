import { Module } from '@nestjs/common';
import { ReportsController } from './reports.controller';
import { ReportsService } from './reports.service';
import { OpenRouterClient } from '../openrouter/openrouter.client';

@Module({
  controllers: [ReportsController],
  providers: [ReportsService, OpenRouterClient],
})
export class ReportsModule {}

