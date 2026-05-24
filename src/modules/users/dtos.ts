import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsString,
  Matches,
  Max,
  Min,
  MinLength,
} from 'class-validator';

export class SignUpDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Pass1234' })
  @IsNotEmpty()
  @MinLength(8)
  @Matches(/^[a-zA-Z0-9]+$/, { message: 'Password must be alphanumeric' })
  password: string;

  @ApiProperty({ example: 'John Doe' })
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({ minimum: 16, maximum: 60, example: 22 })
  @IsNumber()
  @Min(16)
  @Max(60)
  age: number;

  @ApiProperty({ example: '01012345678' })
  @Matches(/^01[0-9]{9}$/, {
    message: 'Mobile must be 11 digits starting with 01',
  })
  mobileNumber: string;

  @ApiProperty({ enum: ['admin', 'normal'] })
  @IsIn(['admin', 'normal'])
  role: string;
}

export class SignInDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Pass1234' })
  @IsNotEmpty()
  password: string;
}
