import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { ApiGatewayController } from './api-gateway.controller';
import { ApiGatewayService } from './api-gateway.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { AuthMiddleware } from './auth/middleware/auth.middleware';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ProductModule } from './product/product.module';
import { CartModule } from './cart/cart.module';
import { FeedbackModule } from './feedback/feedback.module';

@Module({
  imports: [AuthModule,
            UserModule,
            ProductModule,
            CartModule,
            ClientsModule.register([
              {name:'USER_CLIENT',transport:Transport.TCP,options:{host:'localhost',port:3001}},
              {name:'PRODUCT_CLIENT',transport:Transport.TCP,options:{host:'localhost',port:3002}},
              {name:'CART_CLIENT',transport:Transport.TCP,options:{host:'localhost',port:3003}},
              {name:'FEEDBACK_CLIENT',transport:Transport.TCP,options:{host:'localhost',port:3004}},
              {name:'NOTIFICATION_CLIENT',transport:Transport.TCP,options:{host:'localhost',port:3005}}
            ]),
            FeedbackModule
          ],
  controllers: [ApiGatewayController],
  providers: [ApiGatewayService],
})
export class ApiGatewayModule {
  configure(consumer:MiddlewareConsumer){
    consumer.apply(AuthMiddleware).forRoutes({
      path:'*',
      method:RequestMethod.ALL
    })
  }
}
