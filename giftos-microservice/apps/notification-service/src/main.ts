import { NestFactory } from '@nestjs/core';
import { NotificationServiceModule } from './notification-service.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    NotificationServiceModule,
    {
      transport:Transport.TCP,
      options:{
        host:'0.0.0.0',
        port:3005,
      }
    }
  );
  app.useGlobalPipes(new ValidationPipe())
  await app.listen();
}
bootstrap();
