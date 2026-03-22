import { Entity,PrimaryGeneratedColumn,ManyToOne,Column,JoinColumn } from 'typeorm';
import { CartEntity } from './cart.entity';

@Entity({ name: 'cart_items' })
export class CartItemEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => CartEntity, (cart) => cart.items, {nullable: false,onDelete: 'CASCADE'})
  @JoinColumn({ name: 'cart_id' })
  cart: CartEntity;

  @Column({ name: 'product_id' })
  product: number;

  @Column({ nullable: false })
  name: string;

  @Column({ nullable: false })
  quantity: number;

  @Column({type: 'decimal',precision: 10,scale: 2,nullable: false,})
  subtotal: number; 

  @Column({nullable: true})
  imageUrl: string;

  @Column({type: 'decimal',precision: 10,scale: 2,nullable: false})
  price: number;
}