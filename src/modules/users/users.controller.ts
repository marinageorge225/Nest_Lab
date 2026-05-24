import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import type { Request } from 'express';
import { SignInDto, SignUpDto } from './dtos';
import { UsersService } from './users.service';

@Controller('/users')
export class UsersController {
  constructor(private readonly service: UsersService) {}

  @Post('/sign-up')
  signUp(@Body() dto: SignUpDto) {
    return this.service.signUp(dto);
  }

  @Post('/sign-in')
  signIn(@Body() dto: SignInDto) {
    return this.service.signIn(dto);
  }

  @ApiBearerAuth()
  @Get('/my-profile')
  getMyProfile(@Req() req: Request) {
    return this.service.getMyProfile(req['user']);
  }

  @ApiBearerAuth()
  @Get('/all')
  getAllUsers(@Req() req: Request) {
    return this.service.getAllUsers(req['user']);
  }
}
