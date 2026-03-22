import { CanActivate, ExecutionContext, HttpException, HttpStatus } from "@nestjs/common";
import { Observable } from "rxjs";
import { Role } from "../../user/enum/role.enum";


export class AdminGuard implements CanActivate{
    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const request = context.switchToHttp().getRequest();
        const user = request.user;
        if(!user){
            throw new HttpException("UnAuthorized User",HttpStatus.UNAUTHORIZED)
        }
        if(user.role === Role.Admin){
            return true;
        }
        return false;
    }

}