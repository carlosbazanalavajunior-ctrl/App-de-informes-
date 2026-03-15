import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: process.env.FRONTEND_ORIGIN ?? 'http://localhost:3000',
  });

  app.setGlobalPrefix('api');

  const port = process.env.BACKEND_PORT ?? process.env.PORT ?? 4000;
  await app.listen(port);
}

bootstrap();
