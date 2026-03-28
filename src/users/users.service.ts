import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly db: PrismaService) { }

  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  //#1 Bannolja a usert, nem létező esetén kivételt dob.
  async ban(id: number) {
    try {
      return await this.db.user.update({
        data: { banned: true },
        where: { id }
      });
    } catch {
      throw new NotFoundException('User not found');
    }
  }

  //#2 Vissza adja az összes, nem bannolt user-t
  findAll() {
    return this.db.user.findMany({
      where: { banned: false }
    });
  }

  //#3 VIssza adja az adott user adatait, nem bannolt akkor kivételt dob.
  async findOne(id: number) {
    const user = await this.db.user.findUnique({
      where: { id }
    });
    if (!user) throw new NotFoundException('User not found');
    if (user.banned) throw new ForbiddenException('User is banned');
    return user;
  }

  //#4 Törli a usertt, ha bannotlt akkor is, ha nem létezik kivételt dob.
  async remove(id: number) {
    try {
      return await this.db.user.delete({
        where: { id }
      });
    } catch {
      throw new NotFoundException('User not found');
    }
  }

  /**
   * Changes the user's data.
   * Can only change them if not banned.
   * 
   * @param id The user's id
   * @param updateUserDto The data to change
   * @returns The user's modified data, or false if the user was banned.
   */
  async update(id: number, updateUserDto: UpdateUserDto) {
    try {
      return await this.db.user.update({
        data: updateUserDto,
        where: {
          id,
          banned: false
        }
      });
    } catch {
      // TODO: a kivétel típusát is vizsgálni
      return false;
    }
  }
}
