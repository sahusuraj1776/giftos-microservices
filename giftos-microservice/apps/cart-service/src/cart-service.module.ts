import { Module } from '@nestjs/common';
import { CartServiceController } from './cart-service.controller';
import { CartServiceService } from './cart-service.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DB_PASSWORD, DB_PORT, USER_NAME } from './config';
import { CartItemEntity } from './entity/cart-item.entity';
import { CartEntity } from './entity/cart.entity';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type:'postgres',
      host:'localhost',
      port:DB_PORT,
      database:'giftos_microservice',
      username: USER_NAME,
      password:DB_PASSWORD,
      entities:[CartItemEntity,CartEntity],
      synchronize:true
    }),
    TypeOrmModule.forFeature([CartEntity,CartItemEntity]),
    ClientsModule.register([
      {name:'PRODUCT_CLIENT',transport:Transport.TCP,options:{host:'localhost',port:3002}},
      {name:'USER_CLIENT',transport:Transport.TCP,options:{host:'localhost',port:3001}}
    ])
  ],
  controllers: [CartServiceController],
  providers: [CartServiceService],
})
export class CartServiceModule {}