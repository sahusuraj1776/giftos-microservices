import { Module } from '@nestjs/common';
import { ProductController } from './product.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports:[ClientsModule.register([{name:'PRODUCT_CLIENT',transport:Transport.TCP,options:{port:3002,host:'localhost'}}])],
  controllers: [ProductController]
})
export class ProductModule {}
