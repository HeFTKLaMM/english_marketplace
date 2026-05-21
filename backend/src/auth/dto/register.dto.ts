import {
  IsEmail,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8, { message: 'Пароль должен быть не короче 8 символов' })
  @MaxLength(72)
  password: string;

  @IsString()
  @MinLength(3, { message: 'Имя пользователя — минимум 3 символа' })
  @MaxLength(30)
  @Matches(/^[a-zA-Z0-9_]+$/, {
    message: 'Только латиница, цифры и подчёркивание',
  })
  username: string;
}
