import { Controller, Get, Post, Body, Param, Delete, ParseIntPipe, HttpCode, HttpStatus } from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  // #1 ban(id)
  @Post(':id/ban')
  @HttpCode(HttpStatus.OK)
  ban(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.ban(id);
  }

  // #2 findAll()
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  // #3 findOne(id)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }

  // #4 remove(id)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.remove(id);
  }

  // Az update metódushoz
  @Post(':id/update')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }
}