import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateReviewDto) {
    return this.prisma.review.create({
      data: dto,
    });
  }

  findAll() {
    return this.prisma.review.findMany({
      include: {
        user: true,
        book: true,
      },
    });
  }

  findByBook(bookId: string) {
    return this.prisma.review.findMany({
      where: { bookId },
      include: {
        user: true,
      },
    });
  }

  remove(id: string) {
    return this.prisma.review.delete({
      where: { id },
    });
  }
}