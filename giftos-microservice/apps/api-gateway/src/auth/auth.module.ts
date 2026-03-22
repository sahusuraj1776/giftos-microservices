import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports:[JwtModule.register({
    secret:'secret-key',
    global:true,
    signOptions:{expiresIn:'1d'}
  }),
  ClientsModule.register([
    {name:'USER_CLIENT',transport:Transport.TCP,options:{host:'localhost',port:3001}},
    {name:'NOTIFICATION_CLIENT',transport:Transport.TCP,options:{host:'localhost',port:3005}}
  ])],
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule {}
