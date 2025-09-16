import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersService.findOne(email);
    if (user && await bcrypt.compare(password, user.password)) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };
  }

  async register(email: string, password: string, name: string) {
    const existingUser = await this.usersService.findOne(email);
    if (existingUser) {
      throw new UnauthorizedException('Email already in use');
    }

    const user = await this.usersService.create(email, password, name);
    const { password: _, ...result } = user;
    
    return this.login(result);
  }

  async googleLogin(req) {
    if (!req.user) {
      throw new UnauthorizedException('No user from Google');
    }

    let user = await this.usersService.findByGoogleId(req.user.googleId);
    
    if (!user) {
      // Check if user with this email already exists
      const existingUser = await this.usersService.findOne(req.user.email);
      
      if (existingUser) {
        throw new UnauthorizedException('Email already in use');
      }
      
      user = await this.usersService.createWithGoogle(
        req.user.email,
        req.user.name,
        req.user.googleId,
      );
    }

    return this.login(user);
  }

  async instagramLogin(req) {
    if (!req.user) {
      throw new UnauthorizedException('No user from Instagram');
    }

    let user = await this.usersService.findByInstagramId(req.user.instagramId);
    
    if (!user) {
      // Check if user with this email already exists
      const existingUser = await this.usersService.findOne(req.user.email);
      
      if (existingUser) {
        throw new UnauthorizedException('Email already in use');
      }
      
      user = await this.usersService.createWithInstagram(
        req.user.email,
        req.user.name,
        req.user.instagramId,
      );
    }

    return this.login(user);
  }
}