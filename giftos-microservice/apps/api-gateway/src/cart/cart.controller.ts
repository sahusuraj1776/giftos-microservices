import { Body, Controller, Delete, Get, HttpException, HttpStatus, Inject, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { AddItemDto } from './dto/add-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { ClientProxy } from '@nestjs/microservices';
import { AuthGuard } from '../auth/guard/auth.guard';
import { User } from '../user/decorator/user.decorator';
import { firstValueFrom } from 'rxjs';

@Controller('cart')
export class CartController {
    constructor(
        @Inject('CART_CLIENT') private readonly cartClient:ClientProxy
    ){}

    @Get()
    @UseGuards(AuthGuard)
    async getCart(@User('id')id:number){
        console.log("Cart getCart in API Gateway")
        const pattern = {cmd:'cart.getCart'}
        const payload = {id}
        try {
            const response = this.cartClient.send(pattern,payload)
            const cart = await firstValueFrom(response)
            return cart;
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }

    @Delete()
    @UseGuards(AuthGuard)
    async clearCart(@User('id')id:number){
        console.log("Cart clearCart in API Gateway")
        const pattern = {cmd:'cart.clearCart'}
        const payload = {id}
        try {
            const response = this.cartClient.send(pattern,payload)
            const cart = await firstValueFrom(response)
            return cart;
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }

    @Post('items')
    async addItem(@User('id')id:number,@Body()cartItemDto:AddItemDto){
        console.log("Cart addItem in API Gateway")
        const pattern = {cmd:'cart.addItem'}
        const payload = {id,cartItemDto}
        try {
            const response = this.cartClient.send(pattern,payload)
            const cart = await firstValueFrom(response)
            return cart;
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }

    @Delete('items/:itemid')
    async removeItem(@User('id')id:number,@Param('itemid')itemid:number){
        console.log("Cart removeItem in API Gateway")
        const pattern = {cmd:'cart.removeItem'}
        const payload = {id,itemid}
        try {
            const response = this.cartClient.send(pattern,payload)
            const cart = await firstValueFrom(response)
            return cart;
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }
    
    @Patch("items/:itemid")
    async updateItem(@User('id')id:number,@Param("itemid")itemid:number,@Body()cartItemDto:UpdateItemDto){
        console.log("Cart updateItem in API Gateway")
        const pattern = {cmd:'cart.updateItem'}
        const payload = {id,itemid,cartItemDto}
        try {
            const response = this.cartClient.send(pattern,payload)
            const cart = await firstValueFrom(response)
            return cart;
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }
}
