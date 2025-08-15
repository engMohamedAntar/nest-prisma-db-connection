import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}
  async getAllUsers() {
    return await this.prisma.user.findMany(); 
  }
  async createUser(body) {
    return await this.prisma.user.create({
      data: body,
    });
  }
}
