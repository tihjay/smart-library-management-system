import { ReviewsService } from './reviews.service';
export declare class ReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: ReviewsService);
    create(body: any): import(".prisma/client").Prisma.Prisma__ReviewClient<{
        id: string;
        rating: number;
        comment: string | null;
        createdAt: Date;
        userId: string;
        bookId: string;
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
        rating: number;
        comment: string | null;
        createdAt: Date;
        userId: string;
        bookId: string;
    })[]>;
    findByBook(bookId: string): import(".prisma/client").Prisma.PrismaPromise<({
        user: {
            id: string;
            email: string;
            password: string;
        };
    } & {
        id: string;
        rating: number;
        comment: string | null;
        createdAt: Date;
        userId: string;
        bookId: string;
    })[]>;
}
