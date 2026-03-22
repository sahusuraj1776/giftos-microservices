import { IsNotEmpty, IsNumber, IsOptional } from "class-validator";


export class AddItemDto{
    @IsNotEmpty()
    @IsNumber()
    productId:number;

    @IsOptional()
    @IsNumber()
    quantity:number;
}