import { IsEmail, IsEnum, IsNotEmpty, IsNumber, IsString } from "class-validator";
import { Role } from "../enum/role.enum";


export class UserDecoratorDto{
    @IsNumber()
    @IsNotEmpty()
    id: number;

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsEnum(Role)
    @IsNotEmpty()
    role: Role;

    // @IsNotEmpty()
    @IsString()
    phone: string;

    // @IsNotEmpty()
    @IsString()
    address: string;
}