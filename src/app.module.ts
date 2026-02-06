import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MailModule } from './mail/mail.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    // 1. يجب أن يكون الـ ConfigModule أولاً
    ConfigModule.forRoot({
      isGlobal: true
    }),
    // 2. إعداد قاعدة البيانات
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: "postgres",
        url: config.get<string>('DATABASE_URL'),
        synchronize: config.get<string>('NODE_ENV') === 'development',
        autoLoadEntities: true
      })
    }),
    // 3. استيراد موديولات المشروع
    MailModule, // هذا الموديول سيحتوي على إعدادات الإيميل بداخله
    UserModule,
    AuthModule,
  ],
})
export class AppModule { }