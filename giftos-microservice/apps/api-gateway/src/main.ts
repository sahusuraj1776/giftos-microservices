// import { NestFactory } from '@nestjs/core';
// import { ApiGatewayModule } from './api-gateway.module';
// import { MicroserviceOptions, Transport } from '@nestjs/microservices';
// import { ValidationPipe } from '@nestjs/common';

// async function bootstrap() {
//   const app = await NestFactory.createMicroservice<MicroserviceOptions>(
//     ApiGatewayModule,
//     {
//       transport:Transport.TCP,
//       options:{
//         // host:'localhost',
//         port:3000
//       }
//     }
//   );
//   app.useGlobalPipes(new ValidationPipe())
//   await app.listen();
// }
// bootstrap();


import { NestFactory } from '@nestjs/core';
import { ApiGatewayModule } from './api-gateway.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  // Start HTTP server for REST API
  const app = await NestFactory.create(ApiGatewayModule);
  app.useGlobalPipes(new ValidationPipe());
  // app.enableCors()
  await app.listen(3000);
  console.log("API Gateway HTTP server running on port 3000");

  // (Optional) Also start a TCP microservice:
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: { host: '0.0.0.0', port: 4000 },
  });

  await app.startAllMicroservices();
  console.log("API Gateway TCP microservice running on port 4000");
}

bootstrap();