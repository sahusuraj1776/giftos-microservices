import { Role } from "../enum/role.enum";


export interface UserResponseInterface{
    readonly id: number | undefined;
    readonly name: string | undefined;
    readonly email: string | undefined;
    readonly role: Role | undefined;
    readonly phone: string | undefined;
    readonly address: string | undefined;
}