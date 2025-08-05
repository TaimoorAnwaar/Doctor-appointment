import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { log } from 'console';
// const dotenv=require('dotenv');
// dotenv.config();

// Ensure that the JWT_SECRET is loaded from environment variables
// console.log(dotenv.parse(process.env.JWT_SECRET || 'sssss')); // Debugging line to check if JWT_SECRET is loaded correctly

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor( configService: ConfigService) {
   const jwtSecret = configService.get('JWT_SECRET');
console.log('JWT_SECRET from env:', jwtSecret);
console.log('printing process', process.env.JWT_SECRET); 

if (!jwtSecret) {
  console.log('JWT_SECRET is not defined in environment variables');
}

    
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
    });
  }

  async validate(payload: any) {
    return { userId: payload.sub, email: payload.email, role: payload.role };
  }
} 