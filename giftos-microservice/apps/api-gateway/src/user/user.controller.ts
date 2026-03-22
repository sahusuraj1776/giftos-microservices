import { Body, Controller, Get, HttpException, HttpStatus, Inject, Param, Post, UseGuards } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './decorator/user.decorator';
import { AdminGuard } from '../auth/guard/admin.guard';
import { AuthGuard } from '../auth/guard/auth.guard';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { UserDecoratorDto } from './dto/user-decorator.dto';
import { UserResponseInterface } from './type/user-response.interface';

@Controller('api/user')
export class UserController {
    constructor(
        @Inject("USER_CLIENT") private readonly userClient:ClientProxy
    ){}

    @Get()
    @UseGuards(AuthGuard,AdminGuard)
    async findAll():Promise<UserResponseInterface[]>{
        console.log("User findAll in API Gateway")
        const pattern = {cmd:'user.findAll'}
        const response = this.userClient.send(pattern,"")
        const users = await firstValueFrom(response)
        return users
    }

    @Get("me")
    @UseGuards(AuthGuard)
    async whoAmI(@User()user:UserDecoratorDto):Promise<UserResponseInterface>{
        try {
            console.log("User whoAmI in API Gateway")
            const pattern = {cmd:'user.whoAmI'}
            const payload = {user}
            const response = this.userClient.send(pattern,payload)
            const userRes = await firstValueFrom(response)
            return userRes
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }

    @Post()
    async create(@Body()createUserDto:CreateUserDto):Promise<UserResponseInterface>{
        console.log("User create in API Gateway")
        const pattern = {cmd:'user.create'}
        const payload = {createUserDto}
        const response = this.userClient.send(pattern,payload)
        const user = await firstValueFrom(response)
        return user
    }

    @Get(":id")
    @UseGuards(AuthGuard,AdminGuard)
    async findById(@Param("id")id:number):Promise<UserResponseInterface>{
        console.log("User findById in API Gateway")
        const pattern = {cmd:'user.findById'}
        const payload = {id}
        try {
            const response = this.userClient.send(pattern,payload)
            const user = await firstValueFrom(response)
            return user
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }

    @Get('email/:email')
    @UseGuards(AuthGuard,AdminGuard)
    async findByEmail(@Param("email")email:string):Promise<any>{
        console.log("User findByEmail in API Gateway")
        const pattern = {cmd:'user.findByEmail'}
        const payload = {email}
        const response = this.userClient.send(pattern,payload)
        const user = await firstValueFrom(response)
        return user
    }
}
