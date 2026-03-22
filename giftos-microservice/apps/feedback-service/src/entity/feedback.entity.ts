import { BeforeInsert, Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity({name:'feedbacks'})
export class FeedbackEntity{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({name:'product_id',nullable:false})
    productId:number;

    @Column({name:'user_id',nullable:false})
    userId:number;

    @Column({nullable:false})
    title:string;

    @Column({nullable:false})
    content:string;

    @Column({type:'int',nullable:false})
    rating:number;

    @Column({type:'timestamp',default:()=>'CURRENT_TIMESTAMP'})
    createdAt:Date;

    @BeforeInsert()
    insertDate(){
        this.createdAt = new Date()
    }
}