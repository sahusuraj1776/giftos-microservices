import { Module } from '@nestjs/common';
import { FeedbackServiceController } from './feedback-service.controller';
import { FeedbackServiceService } from './feedback-service.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FeedbackEntity } from './entity/feedback.entity';
import { DB_PASSWORD, DB_PORT, USER_NAME } from './config';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type:'postgres',
      host:'localhost',
      port:DB_PORT,
      database:'giftos_microservice',
      username: USER_NAME,
      password:DB_PASSWORD,
      entities:[FeedbackEntity],
      synchronize:true
    }),
    TypeOrmModule.forFeature([FeedbackEntity]),
    ClientsModule.register([
      {name:'PRODUCT_CLIENT',transport:Transport.TCP,options:{host:'localhost',port:3002}}
    ])
  ],
  controllers: [FeedbackServiceController],
  providers: [FeedbackServiceService],
})
export class FeedbackServiceModule {}
