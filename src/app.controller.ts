import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getRoot(): string {
    return "NestJS API is running!";
  }

  @Get("data")
  getData() {
    return {
      message: "Hello from NestJS Backend!",
      status: true
    };
  }
}
