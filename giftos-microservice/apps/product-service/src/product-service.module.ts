import { Module } from '@nestjs/common';
import { ProductServiceController } from './product-service.controller';
import { ProductServiceService } from './product-service.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DB_PASSWORD, DB_PORT, USER_NAME } from './config';
import { ProductEntity } from './entity/product.entity';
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
      entities:[ProductEntity],
      synchronize:true
    }),
    TypeOrmModule.forFeature([ProductEntity]),
    ClientsModule.register([{name:'FEEDBACK_CLIENT',transport:Transport.TCP,options:{host:'localhost',port:3004}}])
  ],
  controllers: [ProductServiceController],
  providers: [ProductServiceService],
})
export class ProductServiceModule {}
