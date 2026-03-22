import { HttpStatus, Inject, Injectable } from '@nestjs/common';
import { CartEntity } from './entity/cart.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CartItemEntity } from './entity/cart-item.entity';
import { Repository } from 'typeorm';
import { UpdateItemDto } from './dto/update-item.dto';
import { AddItemDto } from './dto/add-item.dto';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class CartServiceService {
  constructor(
    @InjectRepository(CartEntity)private readonly cartRepository:Repository<CartEntity>,
    @InjectRepository(CartItemEntity)private readonly cartItemRepository:Repository<CartItemEntity>,
    @Inject('USER_CLIENT') private readonly userClient:ClientProxy,
    @Inject('PRODUCT_CLIENT') private readonly productClient:ClientProxy
  ){}

    response(cart:CartEntity){
        return {
            id:cart.id,
            userId:cart.user,
            items:cart?.items.map(item=>({
                id:item.id,
                productId:item.product,
                name:item.name,
                quantity:item.quantity,
                subTotal:item.subtotal,
                imageUrl:item.imageUrl,
                price:item.price
            })),
            totalAmount:cart.totalAmount,
            totalItems:cart.totalItems,
            currency:cart.currency
        }
    }

    async updateItem(userId: number, itemId: number, cartItemDto: UpdateItemDto) {
        console.log("Service updateItem in API Gateway")
        if (cartItemDto.quantity < 1) {
            return this.removeItem(userId, itemId);
        }
        const quantity = Math.min(99, cartItemDto.quantity);
        const cart = await this.getCart(userId);
        const item = await this.cartItemRepository.findOne({where: { id: itemId },relations: ['cart'],});
        if (!item) {
            throw new RpcException({message:'Cart item not found',status:HttpStatus.NOT_FOUND});
        }
        if (item.cart.id !== cart.id) {
            throw new RpcException({message:"Item does not belong to this user's cart",status:HttpStatus.CONFLICT});
        }
        const subtotal = item.price * quantity;
        item.quantity = quantity;
        item.subtotal = subtotal;
        await this.cartItemRepository.save(item);
        cart.items = cart.items.map(i => i.id === item.id ? item : i);
        this.reCalculateCart(cart);
        return await this.cartRepository.save(cart);
    }


    async removeItem(userId: number, itemId: number) {
        console.log("Service removeItem in API Gateway")
        const cart = await this.getCart(userId);
        const item = await this.cartItemRepository.findOne({where: { id: itemId },relations: ['cart'],});
        if (!item) {
            throw new RpcException({message:'Cart item not found',status:HttpStatus.NOT_FOUND});
        }
        if (item.cart.id !== cart.id) {
            throw new RpcException({message:"Item does not belong to this user's cart",status:HttpStatus.CONFLICT});
        }
        cart.items = cart.items.filter(i => i.id !== item.id);
        await this.cartItemRepository.delete(item.id);
        this.reCalculateCart(cart);
        const updatedCart = await this.cartRepository.save(cart);
        return updatedCart;
    }

    async addItem(id: number, cartItemDto: AddItemDto) {
        try {
            console.log("Service addItem in API Gateway")
            const cart = await this.getCart(id);
            const productPattern = {cmd:'product.getProduct'}
            const productPayload = {id:cartItemDto.productId}
            const productResponse = this.productClient.send(productPattern,productPayload)
            const product = await firstValueFrom(productResponse);
            let item = await this.cartItemRepository.findOne({
                where: { cart, product:product.id },
            });
            if (item===null) {
                item = new CartItemEntity();
                item.cart = cart;
                item.product = product.id;
                item.name = product.name;
                item.price = product.price;
                item.imageUrl = product.imageUrl;
                item.quantity = cartItemDto.quantity;

                cart.items.push(item);
            } else {
                item.quantity = Math.min(99, item.quantity + cartItemDto.quantity);

                const index = cart.items.findIndex(ci => ci.id === item?.id);
                if (index !== -1) cart.items[index] = item;
            }

            item.subtotal = item.quantity * item.price;

            await this.cartItemRepository.save(item);

            this.reCalculateCart(cart);
            await this.cartRepository.save(cart);
            const updatedCart = await this.getCart(id);
            return updatedCart;
        } catch (error) {
            throw new RpcException({message:error.message,status:error.status})
        }
    }

    async clearCart(id: number) {
        console.log("Service clearCart in API Gateway")
        const cart = await this.getCart(id);
        await this.cartItemRepository.delete({cart})
        cart.items = []
        cart.totalAmount = 0
        cart.totalItems = 0
        const clearedCart = await this.cartRepository.save(cart)
        return clearedCart
    }

    async getCart(id: number) {
        console.log("Service getCart in API Gateway")
        const cart = await this.cartRepository.findOne({where:{user:id},relations: ['items']})
        if(cart){
            cart.user = id;
            return cart;
        }
        const newCart = new CartEntity();
        newCart.items = []
        newCart.user = id;
        return await this.cartRepository.save(newCart);
    }

    reCalculateCart(cart:CartEntity){
        let totalCartAmount = 0;
        let totalProductAmount = 0;
        let totalItems = 0;
        for(let i=0;i<cart.items.length;i++){
            totalItems += cart.items[i].quantity;
            totalProductAmount = cart.items[i].quantity * cart.items[i].price;
            totalCartAmount += totalProductAmount;
            cart.items[i].subtotal = totalProductAmount;
        }
        cart.totalAmount = totalCartAmount;
        cart.totalItems = totalItems;
    }
}
