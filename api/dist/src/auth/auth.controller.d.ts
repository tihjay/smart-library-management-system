import { AuthService } from './auth.service';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(body: any): Promise<{
        id: number;
        email: any;
        role: any;
    }>;
    login(body: any): Promise<{
        access_token: string;
    }>;
}
