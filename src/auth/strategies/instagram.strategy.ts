import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-instagram';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class InstagramStrategy extends PassportStrategy(Strategy, 'instagram') {
  constructor(private configService: ConfigService) {
    super({
      clientID: configService.get<string>('INSTAGRAM_CLIENT_ID') || 'dummy-client-id',
      clientSecret: configService.get<string>('INSTAGRAM_CLIENT_SECRET') || 'dummy-client-secret',
      callbackURL: 'http://localhost:3000/auth/instagram/callback',
      scope: ['user_profile', 'user_media'],
    });
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: any,
    done: Function,
  ): Promise<any> {
    const { id, displayName, emails } = profile;
    const user = {
      email: emails ? emails[0].value : `${id}@instagram.com`,
      name: displayName || 'Instagram User',
      instagramId: id,
      accessToken,
    };
    done(null, user);
  }
}