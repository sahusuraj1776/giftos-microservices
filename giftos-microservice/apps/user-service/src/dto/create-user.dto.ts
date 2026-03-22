import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { Role } from "../enum/role.enum";


export class CreateUserDto{
    @IsString()
    @IsNotEmpty()
    readonly name:string;

    @IsEmail()
    @IsNotEmpty()
    readonly email:string;

    @IsString()
    @IsNotEmpty()
    readonly password:string;

    @IsOptional()
    @IsEnum(Role)
    role:string;
}