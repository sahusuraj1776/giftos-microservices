import { BeforeInsert, Column, Entity, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Role } from "../enum/role.enum";
import { hash } from "bcrypt";

@Entity({name:'users'})
export class UserEntity{

    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    name:string;

    @Column({unique:true})
    email:string;

    @Column()
    password:string;

    @Column({default:''})
    phone:string;

    @Column({default:''})
    address:string;

    @Column({default:Role.User})
    role:Role;

    @BeforeInsert()
    async hashPassword(){
        this.password = await hash(this.password,10)
    }
}