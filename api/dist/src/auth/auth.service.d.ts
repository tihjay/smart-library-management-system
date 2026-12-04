import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private readonly jwtService;
    private users;
    constructor(jwtService: JwtService);
    register(body: any): Promise<{
        id: number;
        email: any;
        role: any;
    }>;
    login(body: any): Promise<{
        access_token: string;
    }>;
}
