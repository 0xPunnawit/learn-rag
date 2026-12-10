import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const configService = new ConfigService();
  const port = configService.getOrThrow('PORT');
  const envType = configService.getOrThrow('NODE_ENV');

  const app = await NestFactory.create(AppModule, {});
  await app.listen(port);
  Logger.log(`Start Server on port ${port} in ${envType} mode`, 'Bootstrap');
}
void bootstrap();
