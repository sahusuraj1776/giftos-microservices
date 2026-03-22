import { Inject, Injectable, NestMiddleware } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { ClientProxy } from "@nestjs/microservices";
import { NextFunction } from "express";
import { firstValueFrom, timeout } from "rxjs";

@Injectable()
export class AuthMiddleware implements NestMiddleware{
    constructor(
        private readonly jwtService:JwtService,
        @Inject('USER_CLIENT')private readonly userClient:ClientProxy
    ){}

    async use(req: Request, res: Response, next: NextFunction) {
        if(!req.headers['authorization']){
            req['user'] = null
            next();
            return;
        }
        const token = req.headers['authorization'].split(' ')[1];
        try {
            const payload = await this.jwtService.verifyAsync(token);
            const pattern = {cmd: "user.findById"};
            const payloadId = {id:payload.id}
            const response = this.userClient.send(pattern,payloadId).pipe(timeout(3000));
            req['user'] = await firstValueFrom(response)
        } catch (error) {
            req['user']=null;
        }
        next();
    }
}