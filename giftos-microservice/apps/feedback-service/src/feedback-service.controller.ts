import { Controller } from '@nestjs/common';
import { FeedbackServiceService } from './feedback-service.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { FeedbackEntity } from './entity/feedback.entity';
import { DeleteResult } from 'typeorm';

@Controller()
export class FeedbackServiceController {
  constructor(private readonly feedbackServiceService: FeedbackServiceService) {}

      @MessagePattern({cmd:'feedback.getAllFeedbacks'})
      async getAllFeedbacks(): Promise<FeedbackEntity[]>{
          console.log("Controller getAllFeedbacks in API Gateway")
          const feedbacks = await this.feedbackServiceService.getAllFeedbacks()
          return feedbacks
      }
  
      @MessagePattern({cmd:'feedback.create'})
      async create(@Payload('createFeedbackDto')createFeedbackDto,@Payload('id')id:number): Promise<FeedbackEntity>{
          console.log("Controller create in API Gateway")
          const feedback =  await this.feedbackServiceService.create(createFeedbackDto,id)
          return feedback
      }
  
      @MessagePattern({cmd:'feedback.deleteFeedback'})
      async deleteFeedback(@Payload('id')id:number): Promise<DeleteResult>{
          console.log("Controller deleteFeedback in API Gateway")
          return await this.feedbackServiceService.deleteFeedback(id)
      }
  
      @MessagePattern({cmd:'feedback.getFeedback'})
      async getFeedback(@Payload('id')id:number): Promise<FeedbackEntity>{
          console.log("Controller getFeedback in API Gateway")
          const feedback = await this.feedbackServiceService.getFeedback(id)
          return feedback
      }

      @MessagePattern({cmd:'feedback.getProductFeedback'})
      async getProductFeedback(@Payload('id')id:number): Promise<FeedbackEntity[]>{
          console.log("Controller getProductFeedback in API Gateway")
          const feedback = await this.feedbackServiceService.getProductFeedback(id);
          return feedback
      }
}