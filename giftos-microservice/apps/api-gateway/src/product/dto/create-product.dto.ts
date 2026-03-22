import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateProductDto{

    @IsNotEmpty()
    @IsString()
    name:string;

    @IsNotEmpty()
    @IsString()
    description:string;

    @IsOptional()
    @IsString()
    category:string;
    
    @IsNotEmpty()
    @IsString()
    imageUrl:string;

    @IsNotEmpty()
    @IsNumber()
    price:number;

    @IsOptional()
    @IsString()
    currency:string;
}