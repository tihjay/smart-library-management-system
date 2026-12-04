import { PrismaService } from '../prisma/prisma.service';
type BorrowStatus = 'PENDING' | 'APPROVED' | 'BORROWED' | 'RETURNED' | 'REJECTED';
export declare class BorrowRequestsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, bookId: string): Promise<{
        id: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        userId: string;
        requestedAt: Date;
        approvedAt: Date | null;
        dueDate: Date | null;
        returnedAt: Date | null;
        fineAmount: number;
        bookId: string;
    }>;
    findAll(): Promise<({
        user: {
            id: string;
            email: string;
            password: string;
        };
        book: {
            id: string;
            title: string;
            author: string;
        };
    } & {
        id: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        userId: string;
        requestedAt: Date;
        approvedAt: Date | null;
        dueDate: Date | null;
        returnedAt: Date | null;
        fineAmount: number;
        bookId: string;
    })[]>;
    updateStatus(id: string, status: BorrowStatus): Promise<{
        id: string;
        status: import(".prisma/client").$Enums.BorrowStatus;
        userId: string;
        requestedAt: Date;
        approvedAt: Date | null;
        dueDate: Date | null;
        returnedAt: Date | null;
        fineAmount: number;
        bookId: string;
    }>;
}
export {};
