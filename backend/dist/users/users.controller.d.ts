import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    register(userData: {
        nombre: string;
        email: string;
        password: string;
    }): Promise<{
        message: string;
    }>;
}
