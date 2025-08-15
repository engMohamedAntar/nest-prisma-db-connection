import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
    constructor(private userService: UserService) {}

    @Get()
    async getAllUsers(){
        return this.userService.getAllUsers();
    }
    
    @Post()
    async createUser(@Body() body) {
        await this.userService.createUser(body);
    }

}
