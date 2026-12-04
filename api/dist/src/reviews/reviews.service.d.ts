import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';
export declare class ReviewsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateReviewDto): import(".prisma/client").Prisma.Prisma__ReviewClient<{
        id: string;
        userId: string;
        bookId: string;
        rating: number;
        comment: string | null;
        createdAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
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
        userId: string;
        bookId: string;
        rating: number;
        comment: string | null;
        createdAt: Date;
    })[]>;
    findByBook(bookId: string): import(".prisma/client").Prisma.PrismaPromise<({
        user: {
            id: string;
            email: string;
            password: string;
        };
    } & {
        id: string;
        userId: string;
        bookId: string;
        rating: number;
        comment: string | null;
        createdAt: Date;
    })[]>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__ReviewClient<{
        id: string;
        userId: string;
        bookId: string;
        rating: number;
        comment: string | null;
        createdAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
