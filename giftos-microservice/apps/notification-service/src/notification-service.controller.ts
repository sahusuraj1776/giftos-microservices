import { Controller, Get } from '@nestjs/common';
import { NotificationServiceService } from './notification-service.service';
import { EventPattern, Payload } from '@nestjs/microservices';

@Controller()
export class NotificationServiceController {
  constructor(private readonly notificationServiceService: NotificationServiceService) {}

  @EventPattern({cmd:'sendNotification'})
  sendEmailNotification(@Payload('username')username:string){
    this.notificationServiceService.sendEmailNotification(username)
  }

  @EventPattern({cmd:'sendNotification'})
  sendSMSNotification(@Payload('username')username:string){
    this.notificationServiceService.sendSMSNotification(username)
  }
}
