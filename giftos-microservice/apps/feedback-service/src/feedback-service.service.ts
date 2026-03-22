import { HttpStatus, Inject, Injectable } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { FeedbackEntity } from './entity/feedback.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult, Repository } from 'typeorm';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class FeedbackServiceService {
  constructor(
    @InjectRepository(FeedbackEntity) private readonly feedbackRepository:Repository<FeedbackEntity>,
    @Inject('PRODUCT_CLIENT') private readonly productClient:ClientProxy
  ){}

  async getAllFeedbacks(): Promise<FeedbackEntity[]> {
    console.log("Service getAllFeedbacks in API Gateway")
    return await this.feedbackRepository.find()
  }
  async create(createFeedbackDto: any, id: number):Promise<FeedbackEntity> {
    console.log("Service create in API Gateway")
    const productPattern = {cmd:'product.getProduct'}
    const productPayload = {id:createFeedbackDto.productId}
    try {
      const response = this.productClient.send(productPattern,productPayload)
      const product = await firstValueFrom(response);
    } catch (error) {
      throw new RpcException({message:error.message,status:error.status});
    }

    const feedbacks = await this.getProductFeedback(createFeedbackDto.productId);
    const alreadyExists = feedbacks.findIndex(f=>f.userId === id);
    if(alreadyExists !== -1){
      throw new RpcException({message:"User has Already given his feedback",status:HttpStatus.CONFLICT})
    }

    const feedbackEntity = new FeedbackEntity();
    Object.assign(feedbackEntity,createFeedbackDto);
    feedbackEntity.userId = id;
    return await this.feedbackRepository.save(feedbackEntity);
  }
  async deleteFeedback(id: number): Promise<DeleteResult> {
    console.log("Service deleteFeedback in API Gateway")
    const feedback = await this.getFeedback(id);
    return await this.feedbackRepository.delete(id);
  }

  async getFeedback(id: number):Promise<FeedbackEntity> {
    console.log("Service getFeedback in API Gateway")
    const feedback = await this.feedbackRepository.findOne({where:{id}})
    if(!feedback){
      throw new RpcException({message:"Feedback Not Found",status:HttpStatus.NOT_FOUND})
    }
    return feedback
  }

  async getProductFeedback(id: number):Promise<FeedbackEntity[]> {
    console.log("Service getProductFeedback in API Gateway")
    return await this.feedbackRepository.find({where:{productId:id}})
  }
}
