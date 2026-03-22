import { Controller } from '@nestjs/common';
import { ProductServiceService } from './product-service.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ProductResponseInterface } from './types/product-response.interface';
import { UpdateProductDto } from './dto/update-product.dto';
import { DeleteResult } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';

@Controller()
export class ProductServiceController {
  constructor(private readonly productServiceService: ProductServiceService) {}

      @MessagePattern({cmd:'product.getAllProducts'})
      async getAllProducts(@Payload('query')query:any):Promise<{products: ProductResponseInterface[],totalProducts: number}>{
          console.log("Controller getAllProducts in API Gateway")
          const responses = await this.productServiceService.getAllProducts(query);
          const response = responses.products.map(product=>this.productServiceService.response(product))
          return {products:response,totalProducts:responses.totalProducts}
      }
  
      @MessagePattern({cmd:'product.addProduct'})
      async addProduct(@Payload("createProductDto")createProductDto:CreateProductDto):Promise<ProductResponseInterface>{
          console.log("Controller addProduct in API Gateway")
          const product = await this.productServiceService.addProduct(createProductDto);
          return this.productServiceService.response(product)
      }
  
      @MessagePattern({cmd:'product.productWithFeedback'})
      async productWithFeedback(@Payload('id')id:number){
          console.log("Controller productWithFeedback in API Gateway")
          return this.productServiceService.productWithFeedback(id);
      }
  
      @MessagePattern({cmd:'product.getProduct'})
      async getProduct(@Payload('id')id:number):Promise<ProductResponseInterface>{
          console.log("Controller getProduct in API Gateway")
          const product = await this.productServiceService.getProduct(id);
          return this.productServiceService.response(product)
      }
  
      @MessagePattern({cmd:'product.updateProduct'})
      async updateProduct(@Payload('id')id:number,@Payload("updateProductDto")updateProductDto:UpdateProductDto):Promise<ProductResponseInterface>{
          console.log("Controller updateProduct in API Gateway")
          const product =  await this.productServiceService.updateProduct(id,updateProductDto);
          return this.productServiceService.response(product)
      }
  
      @MessagePattern({cmd:'product.deleteProduct'})
      async deleteProduct(@Payload('id')id:number): Promise<DeleteResult>{
          console.log("Controller deleteProduct in API Gateway")
          return await this.productServiceService.deleteProduct(id);
      }
}
