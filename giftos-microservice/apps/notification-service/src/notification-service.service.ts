import { Injectable } from '@nestjs/common';

@Injectable()
export class NotificationServiceService {
  sendEmailNotification(username:string) {
    console.log(`Email Notification sent to: ${username}`);
  }
  sendSMSNotification(username:string){
    console.log(`SMS Notification sent to: ${username}`);
  }
}
