import { Injectable } from '@nestjs/common';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  private readonly users: User[] = [];
  private idCounter = 1;

  async findOne(email: string): Promise<User | undefined> {
    return this.users.find(user => user.email === email);
  }

  async findById(id: number): Promise<User | undefined> {
    return this.users.find(user => user.id === id);
  }

  async findByGoogleId(googleId: string): Promise<User | undefined> {
    return this.users.find(user => user.googleId === googleId);
  }

  async findByInstagramId(instagramId: string): Promise<User | undefined> {
    return this.users.find(user => user.instagramId === instagramId);
  }

  async create(email: string, password: string, name: string): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user: User = {
      id: this.idCounter++,
      email,
      password: hashedPassword,
      name,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.users.push(user);
    return user;
  }

  async createWithGoogle(email: string, name: string, googleId: string): Promise<User> {
    const user: User = {
      id: this.idCounter++,
      email,
      password: "",
      name,
      googleId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.users.push(user);
    return user;
  }

  async createWithInstagram(email: string, name: string, instagramId: string): Promise<User> {
    const user: User = {
      id: this.idCounter++,
      email,
      password: "",
      name,
      instagramId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.users.push(user);
    return user;
  }
}