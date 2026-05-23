import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
  getMarina(): string {
    return 'Hello Marina!';
  }
  postMarina(): string {
    return 'Marina has been posted!';
  }
}
