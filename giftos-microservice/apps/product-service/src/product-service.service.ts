import { HttpStatus, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductEntity } from './entity/product.entity';
import { DataSource, Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { DeleteResult } from 'typeorm/browser';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { ProductResponseInterface } from './types/product-response.interface';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ProductServiceService {
    constructor(
        @InjectRepository(ProductEntity) private readonly productRepository:Repository<ProductEntity>,
        @Inject('FEEDBACK_CLIENT') private readonly feedbackClient:ClientProxy,
        private readonly dataSource:DataSource
    ){}
      
      response(product: ProductEntity|null):ProductResponseInterface {
          return {
              id:product?.id,
              name:product?.name,
              description:product?.description,
              category:product?.category,
              imageUrl:product?.imageUrl,
              price:product?.price,
              currency:product?.currency,
              createdAt:product?.createdAt,
              updatedAt:product?.updatedAt
          }
      }
  
      async getAllProducts(query:any): Promise<{products: ProductEntity[];totalProducts: number}>{
            console.log("Service getAllProducts in API Gateway")
            const queryBuilder = this.dataSource
                                        .getRepository(ProductEntity)
                                        .createQueryBuilder('products')
                                        .select()
            const totalProducts = await queryBuilder.getCount()
            if(query.page && query.size){
                queryBuilder.limit(query.size)
                queryBuilder.offset(query.page*query.size)
            }
            const products = await queryBuilder.getMany()
            const res = {products,totalProducts}
            return res
      }
  
      async getProduct(id: number): Promise<ProductEntity>{
          console.log("Service getProduct in API Gateway")
          const product = await this.productRepository.findOne({where:{id}})
          if(!product){
              throw new RpcException({message:"Product Not Found",status:HttpStatus.NOT_FOUND})
          }
          return product
      }
  
      async productWithFeedback(id: number) {
          console.log("Service productWithFeedback in API Gateway")
          const product = this.response(await this.getProduct(id));
          let feedback = []
          try {
            const pattern = {cmd:'feedback.getProductFeedback'}
            const payload = {id}
            const response = this.feedbackClient.send(pattern,payload)
            feedback = await firstValueFrom(response);
          } catch (error) {
            throw new RpcException({message:error.message,status:error.status})
          }
          const res = {...product,feedback}
          return res;
      }
  
      async addProduct(createProductDto: CreateProductDto): Promise<ProductEntity> {
          console.log("Service addProduct in API Gateway")
          const check = await this.productRepository.findOne({where:{name:createProductDto.name}})
          if(check){
              throw new RpcException({message:"Product Already Exists",status:HttpStatus.CONFLICT})
          }
          const product = new ProductEntity()
          Object.assign(product,createProductDto);
          return await this.productRepository.save(product);
      }
  
      async updateProduct(id: number, updateProductDto: UpdateProductDto): Promise<ProductEntity>{
          console.log("Service updateProduct in API Gateway")
          const product = await this.getProduct(id)
          Object.assign(product,updateProductDto);
          return await this.productRepository.save(product)
      }
  
      async deleteProduct(id: number): Promise<DeleteResult>{
          console.log("Service deleteProduct in API Gateway")
          await this.getProduct(id)
          return await this.productRepository.delete(id);
      }
}
