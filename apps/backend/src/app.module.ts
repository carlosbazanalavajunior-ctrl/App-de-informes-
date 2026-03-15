import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ReportsModule } from './reports/reports.module';
import { DataModule } from './data/data.module';
import { DocumentsModule } from './documents/documents.module';

@Module({
  imports: [ReportsModule, DataModule, DocumentsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
