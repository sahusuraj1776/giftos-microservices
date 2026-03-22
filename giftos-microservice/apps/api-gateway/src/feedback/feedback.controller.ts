import { Body, Controller, Delete, Get, HttpException, HttpStatus, Inject, Param, Post, UseGuards } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { User } from '../user/decorator/user.decorator';
import { AuthGuard } from '../auth/guard/auth.guard';
import { AdminGuard } from '../auth/guard/admin.guard';

@Controller('feedback')
export class FeedbackController {
    constructor(
        @Inject('FEEDBACK_CLIENT') private readonly feedbackClient:ClientProxy
    ){}

    @Get()
    async getAllFeedbacks(){
        console.log("Feedback getAllFeedbacks in API Gateway")
        const pattern = {cmd:'feedback.getAllFeedbacks'}
        const payload = {}
        try {
            const response = this.feedbackClient.send(pattern,payload);
            const feedbacks = await firstValueFrom(response)
            return feedbacks
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }

    @Post()
    @UseGuards(AuthGuard)
    async create(@Body()createFeedbackDto,@User('id')id:number){
        console.log("Cart create in API Gateway")
        const pattern = {cmd:'feedback.create'}
        const payload = {createFeedbackDto,id}
        try {
            const response = this.feedbackClient.send(pattern,payload);
            const feedback = await firstValueFrom(response)
            return feedback
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }

    @Delete(':id')
    @UseGuards(AuthGuard,AdminGuard)
    async deleteFeedback(@Param('id')id:number){
        console.log("Feedback deleteFeedback in API Gateway")
        const pattern = {cmd:'feedback.deleteFeedback'}
        const payload = {id}
        try {
            const response = this.feedbackClient.send(pattern,payload);
            const feedbacks = await firstValueFrom(response)
            return feedbacks
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }

    @Get(':id')
    async getFeedback(@Param('id')id:number){
        console.log("Feedback getFeedback in API Gateway")
        const pattern = {cmd:'feedback.getFeedback'}
        const payload = {id}
        try {
            const response = this.feedbackClient.send(pattern,payload);
            const feedback = await firstValueFrom(response)
            return feedback
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }
    @Get('product/:id')
    async getProductFeedback(@Param('id')id:number){
        console.log("Feedback getProductFeedback in API Gateway")
        const pattern = {cmd:'feedback.getProductFeedback'}
        const payload = {id}
        try {
            const response = this.feedbackClient.send(pattern,payload);
            const feedbacks = await firstValueFrom(response)
            return feedbacks
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }
}
