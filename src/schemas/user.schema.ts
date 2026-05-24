import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema()
export class User {
  @Prop({ unique: true, required: true })
  email: string;

  @Prop({ required: true, select: false })
  password: string;

  @Prop({ required: true })
  fullName: string;

  @Prop({ min: 16, max: 60 })
  age: number;

  @Prop({ required: true })
  mobileNumber: string;

  @Prop({ enum: ['admin', 'normal'], default: 'normal' })
  role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
