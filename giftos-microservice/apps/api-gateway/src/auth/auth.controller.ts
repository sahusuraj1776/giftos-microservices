import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { LoginUserDto } from '../user/dto/login-user.dto';
import { UserResponseInterface } from '../user/type/user-response.interface';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService:AuthService){}

    @Post('register')
    async register(@Body()registerDto:CreateUserDto):Promise<UserResponseInterface>{
        console.log("Auth register in API Gateway")
        return await this.authService.register(registerDto)
    }

    @Post('login')
    async login(@Body()loginDto:LoginUserDto): Promise<{token: string}>{
        console.log("Auth login in API Gateway")
        return await this.authService.login(loginDto)
    }
}
