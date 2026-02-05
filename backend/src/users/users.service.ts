import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async register(userData: Partial<User>) {
    try {
      const user = this.usersRepository.create(userData);
      await this.usersRepository.save(user);
      return { message: 'Usuario registrado correctamente' };
    } catch (error) {
      console.error('Error al registrar usuario:', error);
      if (error.code === 'ER_DUP_ENTRY' || error.errno === 1062) {
        throw new Error('El correo electrónico ya está registrado.');
      }
      throw new Error('Error al registrar el usuario.');
    }
  }
}
