import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    create(createBookDto: CreateBookDto): import(".prisma/client").Prisma.Prisma__BookClient<{
        id: string;
        title: string;
        author: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    findAll(genreId?: string, search?: string, page?: string, limit?: string): Promise<({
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
    update(id: string, updateBookDto: UpdateBookDto): import(".prisma/client").Prisma.Prisma__BookClient<{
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
