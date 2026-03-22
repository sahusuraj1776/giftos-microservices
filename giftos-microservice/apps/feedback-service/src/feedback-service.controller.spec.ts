import { Test, TestingModule } from '@nestjs/testing';
import { FeedbackServiceController } from './feedback-service.controller';
import { FeedbackServiceService } from './feedback-service.service';

describe('FeedbackServiceController', () => {
  let feedbackServiceController: FeedbackServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [FeedbackServiceController],
      providers: [FeedbackServiceService],
    }).compile();

    feedbackServiceController = app.get<FeedbackServiceController>(FeedbackServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(feedbackServiceController.getHello()).toBe('Hello World!');
    });
  });
});
