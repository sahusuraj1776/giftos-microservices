import { Body, Controller, Delete, Get, HttpException, Inject, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductResponseInterface } from './types/product-response.interface';
import { DeleteResult } from 'typeorm';
import { AuthGuard } from '../auth/guard/auth.guard';
import { AdminGuard } from '../auth/guard/admin.guard';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, timeout } from 'rxjs';

@Controller('api/product')
export class ProductController {

    constructor(@Inject('PRODUCT_CLIENT') private readonly productClient:ClientProxy ){}

    @Get()
    // async getAllProducts(@Query()query:any):Promise<ProductResponseInterface[]>{
    async getAllProducts(@Query()query:any){
        console.log("Product getAllProducts in API Gateway")
        const pattern = {cmd:'product.getAllProducts'}
        const payload = {query}
        try {
            const response = this.productClient.send(pattern,payload);
            // await new Promise(resolve => setTimeout(resolve, 10000));
            const products = await firstValueFrom(response)
            return products
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }

    @Post()
    @UseGuards(AuthGuard,AdminGuard)
    async addProduct(@Body()createProductDto:CreateProductDto):Promise<ProductResponseInterface>{ 
        console.log("Product addProduct in API Gateway")
        const pattern = {cmd:'product.addProduct'}
        const payload = {createProductDto}

        try {
            const response = this.productClient.send(pattern,payload);
            const product = await firstValueFrom(response)
            return product
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }

    @Get('feed/:id')
    async productWithFeedback(@Param('id')id:number){
        console.log("Product productWithFeedback in API Gateway")
        const pattern = {cmd:'product.productWithFeedback'}
        const payload = {id}

        try {
            const response = this.productClient.send(pattern,payload);
            const product = await firstValueFrom(response)
            return product
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }

    @Get(':id')
    async getProduct(@Param('id')id:number):Promise<ProductResponseInterface>{
        console.log("Product getProduct in API Gateway")
        const pattern = {cmd:'product.getProduct'}
        const payload = {id}
        try {
            const response = this.productClient.send(pattern,payload);
            const product = await firstValueFrom(response)
            return product
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }

    @Patch(':id')
    @UseGuards(AuthGuard,AdminGuard)
    async updateProduct(@Param('id')id:number,@Body()updateProductDto:UpdateProductDto):Promise<ProductResponseInterface>{
        console.log("Product updateProduct in API Gateway")
        const pattern = {cmd:'product.updateProduct'}
        const payload = {id,updateProductDto}
        try {
            const response = this.productClient.send(pattern,payload);
            const product = await firstValueFrom(response)
            return product
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }

    @Delete(':id')
    @UseGuards(AuthGuard,AdminGuard)
    async deleteProduct(@Param('id')id:number): Promise<DeleteResult>{
        console.log("Product deleteProduct in API Gateway")
        const pattern = {cmd:'product.deleteProduct'}
        const payload = {id}
        try {
            const response = this.productClient.send(pattern,payload);
            const deleteres = await firstValueFrom(response)
            return deleteres
        } catch (error) {
            throw new HttpException(error.message,error.status)
        }
    }
}
