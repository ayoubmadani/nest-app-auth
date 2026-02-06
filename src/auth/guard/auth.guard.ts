import {
    BadRequestException,
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable() // لا تنسى إضافة Injectable لكي يستطيع Nest حقن الـ JwtService
export class AuthGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private config : ConfigService
) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const [type, token] = request.headers.authorization?.split(' ') ?? [];

    if (type != 'bearer') {
        throw new BadRequestException('Bad Reqquest')
    }

    if (!token) {
      throw new UnauthorizedException('Login New');
    }

    try {
      // التحقق من صحة التوكن
      const payload = await this.jwtService.verifyAsync(token, {
        secret: this.config.get<string>('JWT_SECRET'), // تأكد من وجوده في ملف .env
      });

      // وضع بيانات المستخدم داخل الطلب (Request) لكي نستخدمها في الـ Controllers
      request['user'] = payload;
    } catch {
      throw new UnauthorizedException('Login New');
    }

    return true;
  }
}