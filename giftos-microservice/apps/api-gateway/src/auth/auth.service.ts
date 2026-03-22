import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ClientProxy } from '@nestjs/microservices';
import bcrypt  from "bcrypt";
import { firstValueFrom, timeout } from 'rxjs';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { LoginUserDto } from '../user/dto/login-user.dto';
import { UserResponseInterface } from '../user/type/user-response.interface';

@Injectable()
export class AuthService {
    constructor(
        private readonly jwtService:JwtService,
        @Inject('USER_CLIENT') private readonly userClient:ClientProxy,
        @Inject('NOTIFICATION_CLIENT') private readonly notificationClient:ClientProxy
    ){}

    async register(createUserDto: CreateUserDto):Promise<UserResponseInterface> {
        try {
            const pattern = {cmd: "user.create"}
            const payload = {createUserDto}
            const response = this.userClient.send(pattern,payload)
            const user = await firstValueFrom(response);
            const notiPattern = {cmd:'sendNotification'}
            const notiPayload = {username:createUserDto.name}
            this.notificationClient.emit(notiPattern,notiPayload)
            return user
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }
    async login(loginDto: LoginUserDto): Promise<{token: string;}>{
        const pattern = {cmd: "user.findByEmail"}
        const email = loginDto.email
        const payloadEmail = {email}
        const response = this.userClient.send(pattern,payloadEmail).pipe(timeout(3000))
        const user = await firstValueFrom(response)
        if(!user){
            throw new HttpException("Invalid Credentials.",HttpStatus.NOT_FOUND)
        }
        const isMatch = await bcrypt.compare(loginDto.password,user.password)
        if(!isMatch){
            throw new HttpException("Incorrect Password.",HttpStatus.CONFLICT)
        }
        const payload = {id:user.id,email:user.email,role:user.role}
        const token  = await this.jwtService.signAsync(payload)
        return {token}
    }
}
