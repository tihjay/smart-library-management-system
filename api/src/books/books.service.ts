import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BooksService {
  constructor(private prisma: PrismaService) {}

  create(createBookDto: any) {
    return this.prisma.book.create({
      data: createBookDto,
    });
  }

  async findAll(
    genreId?: string,
    search?: string,
    page = 1,
    limit = 10,
  ) {
    const where: any = {};

    if (search) {
      where.OR = [
        {
          title: {
            contains: search,
            mode: 'insensitive',
          },
        },
        {
          author: {
            contains: search,
            mode: 'insensitive',
          },
        },
      ];
    }

    return this.prisma.book.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,

      include: {
        reviews: true,
      },
    });
  }

  findOne(id: string) {
    return this.prisma.book.findUnique({
      where: { id },

      include: {
        reviews: {
          include: {
            user: true,
          },
        },
      },
    });
  }

  update(id: string, updateBookDto: any) {
    return this.prisma.book.update({
      where: { id },
      data: updateBookDto,
    });
  }

  remove(id: string) {
    return this.prisma.book.delete({
      where: { id },
    });
  }
}