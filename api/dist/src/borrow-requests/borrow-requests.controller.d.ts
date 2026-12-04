import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
type BorrowStatus = 'PENDING' | 'APPROVED' | 'BORROWED' | 'RETURNED' | 'REJECTED';
export declare class BorrowRequestsController {
    private readonly borrowRequestsService;
    constructor(borrowRequestsService: BorrowRequestsService);
    create(req: any, dto: CreateBorrowRequestDto): Promise<{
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
