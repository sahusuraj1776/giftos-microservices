import { Module } from '@nestjs/common';
import { FeedbackController } from './feedback.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports:[ClientsModule.register([
    {name:"FEEDBACK_CLIENT",transport:Transport.TCP,options:{host:'localhost',port:3004}}
  ])],
  controllers: [FeedbackController]
})
export class FeedbackModule {}
