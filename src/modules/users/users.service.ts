import {
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { Model } from 'mongoose';
import { User } from '../../schemas/user.schema';
import { SignInDto, SignUpDto } from './dtos';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
    private readonly configService: ConfigService,
  ) {}

  async signUp(dto: SignUpDto) {
    dto.password = await bcrypt.hash(dto.password, 12);
    const user = (await this.userModel.create(dto)).toObject();
    const { password, ...result } = user;
    return result;
  }

  async signIn(dto: SignInDto) {
    const user = await this.userModel.findOne(
      { email: dto.email },
      { password: 1, fullName: 1, age: 1, role: 1 },
    );
    if (!user) throw new NotFoundException();

    const match = await bcrypt.compare(dto.password, user.password);
    if (!match) throw new UnauthorizedException();

    const token = jwt.sign(
      { email: user.email, role: user.role, id: user._id },
      this.configService.getOrThrow('JWT_SECRET'),
    );

    return {
      profile: { fullName: user.fullName, age: user.age },
      token,
    };
  }

  async getMyProfile(userPayload: any) {
    const user = await this.userModel.findById(userPayload.id);
    if (!user) throw new NotFoundException();
    return user;
  }

  async getAllUsers(userPayload: any) {
    if (userPayload.role !== 'admin') throw new ForbiddenException();
    return this.userModel.find({ _id: { $ne: userPayload.id } });
  }
}
