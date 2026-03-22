import { Controller } from '@nestjs/common';
import { CartServiceService } from './cart-service.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AddItemDto } from './dto/add-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { CartResponseInterface } from './type/cart-response.interface';

@Controller()
export class CartServiceController {
  constructor(private readonly cartServiceService: CartServiceService) {}

      @MessagePattern({cmd:'cart.getCart'})
      async getCart(@Payload('id')id:number):Promise<CartResponseInterface>{
          console.log("Controller getCart in API Gateway")
          const cart = await this.cartServiceService.getCart(id);
          return this.cartServiceService.response(cart);
      }
  
      @MessagePattern({cmd:'cart.clearCart'})
      async clearCart(@Payload('id')id:number):Promise<CartResponseInterface>{
          console.log("Controller clearCart in API Gateway")
          const cart = await this.cartServiceService.clearCart(id);
          return this.cartServiceService.response(cart);
      }
  
      @MessagePattern({cmd:'cart.addItem'})
      async addItem(@Payload('id')id:number,@Payload('cartItemDto')cartItemDto:AddItemDto):Promise<CartResponseInterface>{
          console.log("Controller addItem in API Gateway")
          const cart = await this.cartServiceService.addItem(id,cartItemDto);
          return this.cartServiceService.response(cart);
      }
  
      @MessagePattern({cmd:'cart.removeItem'})
      async removeItem(@Payload('id')id:number,@Payload('itemid')itemId:number):Promise<CartResponseInterface>{
          console.log("Controller removeItem in API Gateway")
          const cart = await this.cartServiceService.removeItem(id,itemId)
          return this.cartServiceService.response(cart);
      }
      
      @MessagePattern({cmd:'cart.updateItem'})
      async updateItem(@Payload('id')id:number,@Payload("itemid")itemId:number,@Payload('cartItemDto')cartItemDto:UpdateItemDto):Promise<CartResponseInterface>{
          console.log("Controller updateItem in API Gateway")
          const cart = await this.cartServiceService.updateItem(id,itemId,cartItemDto);
          return this.cartServiceService.response(cart);
      }
}
