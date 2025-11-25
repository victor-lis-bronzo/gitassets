import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    // NOTE: To use ValidationPipe, you need to enable it in main.ts
    // app.useGlobalPipes(new ValidationPipe());
    return this.usersService.create(createUserDto);
  }
}
