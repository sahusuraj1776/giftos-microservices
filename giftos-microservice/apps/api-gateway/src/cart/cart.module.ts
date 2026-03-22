import { Module } from '@nestjs/common';
import { CartController } from './cart.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports:[ClientsModule.register([{name:'CART_CLIENT',transport:Transport.TCP,options:{host:'localhost',port:3003}}])],
  controllers: [CartController]
})
export class CartModule {}
