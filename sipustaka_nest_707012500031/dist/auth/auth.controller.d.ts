import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
export declare class AuthController {
    private readonly auth;
    constructor(auth: AuthService);
    register(dto: RegisterDto): Promise<{
        message: string;
        user: {
            id: number;
            name: string;
            email: string;
        };
    }>;
    login(dto: LoginDto): Promise<{
        message: string;
        token_type: string;
        access_token: string;
        user: {
            id: number;
            name: string;
            email: string;
        };
    }>;
    me(req: any): any;
    logout(): {
        message: string;
    };
}
