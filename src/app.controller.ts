import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  // get this function from app.service.ts and add it to app.controller.ts
  @Get('/Marina')
  getMarina(): string {
    return this.appService.getMarina();
  }

  @Post('/Marina')
  postMarina(): string {
    return this.appService.postMarina();
  }
}
