import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, Res, UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginDto } from "./dto/login.dto";
import { CreateUserDto } from "src/user/dto/create-user.dto";
import { VerifyEmailDto } from "./dto/verifyEmail.dto";
import { ResetPasswordDto } from "./dto/resetPassword";
import { AuthGuard } from "@nestjs/passport";
import express from 'express';
import { ConfigService } from "@nestjs/config";

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly config : ConfigService
    ) { }

    @Post('login')
    @HttpCode(HttpStatus.OK)
    login(@Body() dto: LoginDto) {
        return this.authService.login(dto)
    }

    @Post('register')
    register(@Body() dto: CreateUserDto) {
        return this.authService.register(dto)
    }

    @Post('resend-otp')
    @HttpCode(HttpStatus.OK)
    resendOtp(@Body('email') email: string) {
        return this.authService.resendOtp(email)
    }

    @Post('verify-email')
    @HttpCode(HttpStatus.OK)
    verifyEmail(@Body() dto: VerifyEmailDto) {
        return this.authService.verifyEmail(dto)
    }

    @Post('forgot-password')
    @HttpCode(HttpStatus.OK)
    async forgotPassword(@Body('email') email: string) {
        return this.authService.forgotPassword(email);
    }

    // 5. تنفيذ تغيير كلمة المرور باستخدام الرمز
    @Post('reset-password')
    @HttpCode(HttpStatus.OK)
    async resetPassword(@Body() dto: ResetPasswordDto) {
        return this.authService.resetPassword(dto);
    }

    @Get('google')
    @UseGuards(AuthGuard('google'))
    async googleAuth(@Req() req) { }

    @Get('google/callback')
    @UseGuards(AuthGuard('google'))
    async googleAuthRedirect(@Req() req, @Res() res: express.Response) {
        const result = await this.authService.login(req.user);
        const token = result.access_token;

        // 2. إعادة التوجيه إلى Next.js مع إرسال التوكن في الـ Query Params
        // تأكد أن الرابط يطابق المسار الذي أنشأته في Next.js
        const frontendUrl = `${this.config.get<string>('FRONT_URL')}/auth/callback?token=${token}`;

        return res.redirect(frontendUrl);
    }

    

}