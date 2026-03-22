import { NestFactory } from '@nestjs/core';
import { CartServiceModule } from './cart-service.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(CartServiceModule,{
    transport:Transport.TCP,
    options:{
      host:'0.0.0.0',
      port:3003
    }
  });
  app.useGlobalPipes(new ValidationPipe())
  await app.listen();
}
bootstrap();
