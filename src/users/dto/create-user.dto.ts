import { IsEmail, IsIn, IsNotEmpty, IsString, Matches, MaxLength, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @Matches(/^(\+977)?9[678]\d{8}$/, { message: 'Enter a valid Nepali mobile number' })
  phone: string;

  @IsEmail()
  email: string;

  @IsIn(['customer', 'provider'])
  accountType: string;

  @IsString()
  @MinLength(8)
  @MaxLength(64)
  password: string;
}