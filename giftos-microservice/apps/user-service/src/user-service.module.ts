import { Module } from '@nestjs/common';
import { UserServiceController } from './user-service.controller';
import { UserServiceService } from './user-service.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './entity/user.entity';
import { DB_PASSWORD, DB_PORT, USER_NAME } from './config';

@Module({
  imports: [TypeOrmModule.forRoot({
    type:'postgres',
    host:'localhost',
    port:DB_PORT,
    database:'giftos_microservice',
    username: USER_NAME,
    password:DB_PASSWORD,
    entities:[UserEntity],
    synchronize:true
  }),
  TypeOrmModule.forFeature([UserEntity])],
  controllers: [UserServiceController],
  providers: [UserServiceService],
})
export class UserServiceModule {}
