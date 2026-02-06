import { IsEmail, IsEnum, IsOptional, IsString } from "class-validator";
import { AuthProvider } from "src/user/entities/user.entity";


export class LoginDto{
    @IsEmail()
    email:string;

    @IsString()
    @IsOptional()
    password?:string;

    @IsEnum(AuthProvider)
    @IsOptional()
    provider?:AuthProvider
}