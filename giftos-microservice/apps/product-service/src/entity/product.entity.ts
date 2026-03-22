import { BeforeInsert, BeforeUpdate, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name:'products'})
export class ProductEntity{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({nullable:false,unique:true})
    name:string;

    @Column({nullable:false})
    description:string;

    @Column({default:''})
    category:string;
    
    @Column({nullable:false})
    imageUrl:string;

    @Column({type: 'decimal',precision: 10,scale: 2,nullable:false})
    price:number;

    @Column({default:"INR"})
    currency:string;

    @Column({type:'timestamp',default:()=>'CURRENT_TIMESTAMP'})
    createdAt:Date

    @Column({type:'timestamp',default:()=>'CURRENT_TIMESTAMP'})
    updatedAt:Date

    @BeforeInsert()
    insertTime(){
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }

    @BeforeUpdate()
    updateTime(){
        this.updatedAt = new Date();
    }
}