import { IsNumber, IsOptional, IsString } from "class-validator";

export class UpdateProductDto{

    @IsOptional()
    @IsString()
    name:string;

    @IsOptional()
    @IsString()
    description:string;

    @IsOptional()
    @IsString()
    category:string;
    
    @IsOptional()
    @IsString()
    imageUrl:string;

    @IsOptional()
    @IsNumber()
    price:number;

    @IsOptional()
    @IsString()
    currency:string;
}