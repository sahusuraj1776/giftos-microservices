import { Controller } from '@nestjs/common';
import { UserServiceService } from './user-service.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateUserDto } from './dto/create-user.dto';
import { UserEntity } from './entity/user.entity';
import { UserDecoratorDto } from './dto/user-decorator.dto';
import type { UserResponseInterface } from './type/user-response.interface';

@Controller()
export class UserServiceController {
  constructor(private readonly userServiceService: UserServiceService) {}

  @MessagePattern({cmd: "user.findAll"})
  async findAll():Promise<UserResponseInterface[]>{
      console.log("Controller findAll in API Gateway")
      const users = await this.userServiceService.findAll()
      const res = users.map(user=>this.userServiceService.response(user))
      return res;
  }

  @MessagePattern({cmd:'user.whoAmI'})
  whoAmI(@Payload("user")user:UserDecoratorDto):UserResponseInterface{
      console.log("Controller whoAmI in API Gateway")
      return user;
  }

  @MessagePattern({cmd: "user.create"})
  async create(@Payload("createUserDto")createUserDto:CreateUserDto):Promise<UserResponseInterface>{
      console.log("Controller create in API Gateway")
      const user = await this.userServiceService.create(createUserDto)
      return this.userServiceService.response(user)
  }

  @MessagePattern({cmd: "user.findById"})
  async findById(@Payload("id")id:number):Promise<UserResponseInterface>{
      console.log("Controller findById in API Gateway")
      const user = await this.userServiceService.findById(id);
      return this.userServiceService.response(user);
  }

  @MessagePattern({cmd: "user.findByEmail"})
  async findByEmail(@Payload("email")email:string): Promise<UserEntity | null>{   
      console.log("Controller findByEmail in API Gateway")
    const user = await this.userServiceService.findByEmail(email) 
    return user;
  }
}
