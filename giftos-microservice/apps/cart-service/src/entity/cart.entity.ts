import { Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { CartItemEntity } from "./cart-item.entity";


@Entity({name:'carts'})
export class CartEntity{

    @PrimaryGeneratedColumn()
    id:number;

    @Column({ name: 'user_id',unique:true })
    user:number;
    
    @OneToMany(() => CartItemEntity, (item) => item.cart, {cascade: true,eager: true})
    items: CartItemEntity[];
    
    @Column({ nullable: false, default: 0 })
    totalItems: number;
    
    @Column({type: 'decimal',precision: 10,scale: 2,nullable: false,default: 0})
    totalAmount: number;

    @Column({default: 'INR'})
    currency: string;
}