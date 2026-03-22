import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './entity/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { RpcException } from '@nestjs/microservices';
import { UserResponseInterface } from './type/user-response.interface';

@Injectable()
export class UserServiceService {
  constructor(@InjectRepository(UserEntity)private readonly userRepository:Repository<UserEntity>){}
  
      response(user:UserEntity|null):UserResponseInterface{
          const userDto = {
              id:user?.id,
              name:user?.name,
              email:user?.email,
              role:user?.role,
              phone:user?.phone,
              address:user?.address
          }
          return userDto;
      }
      async findByEmail(email:string): Promise<UserEntity|null>{
        console.log("Service findByEmail in API Gateway")
        return await this.userRepository.findOne({where:{email}})
      }
  
      async create(user:CreateUserDto): Promise<UserEntity>{
        console.log("Service create in API Gateway")
        const userInstance = new UserEntity();
        Object.assign(userInstance,user);
        const findUser = await this.findByEmail(userInstance.email)
        if(findUser){
        throw new RpcException({message:"User Already Exists with this email",status:HttpStatus.CONFLICT})
        }
        return await this.userRepository.save(userInstance);
      }

      
  
      async findAll(): Promise<UserEntity[]> {
        console.log("Service findAll in API Gateway")
          return await this.userRepository.find();
      }
  
      async findById(id: number): Promise<UserEntity> {
        console.log("Service findById in API Gateway")
        const user = await this.userRepository.findOne({where:{id}});
        if(!user){
            throw new RpcException({message:"User Not Found",status:HttpStatus.CONFLICT})
        }
        return user;
      }
}
