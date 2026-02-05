import { Repository } from 'typeorm';
import { User } from './user.entity';
export declare class UsersService {
    private usersRepository;
    constructor(usersRepository: Repository<User>);
    register(userData: Partial<User>): Promise<{
        message: string;
    }>;
}
