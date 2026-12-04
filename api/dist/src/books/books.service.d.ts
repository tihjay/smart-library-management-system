import { PrismaService } from '../prisma/prisma.service';
export declare class BooksService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createBookDto: any): import(".prisma/client").Prisma.Prisma__BookClient<{
        id: string;
        title: string;
        author: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    findAll(genreId?: string, search?: string, page?: number, limit?: number): Promise<({
        reviews: {
            id: string;
            rating: number;
            comment: string | null;
            userId: string;
            bookId: string;
            createdAt: Date;
        }[];
    } & {
        id: string;
        title: string;
        author: string;
    })[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__BookClient<{
        reviews: ({
            user: {
                id: string;
                email: string;
                password: string;
            };
        } & {
            id: string;
            rating: number;
            comment: string | null;
            userId: string;
            bookId: string;
            createdAt: Date;
        })[];
    } & {
        id: string;
        title: string;
        author: string;
    }, null, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, updateBookDto: any): import(".prisma/client").Prisma.Prisma__BookClient<{
        id: string;
        title: string;
        author: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__BookClient<{
        id: string;
        title: string;
        author: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
