import { Test, TestingModule } from '@nestjs/testing';
import { ReviewsService } from './reviews.service';
import { PrismaService } from '../prisma/prisma.service';

describe('ReviewsService', () => {
  let service: ReviewsService;

  const mockPrisma = {
    review: {
      create: jest.fn(),
      findMany: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReviewsService,
        {
          provide: PrismaService,
          useValue: mockPrisma,
        },
      ],
    }).compile();

    service = module.get<ReviewsService>(ReviewsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should create a review', async () => {
    const dto = {
      rating: 5,
      comment: 'Excellent book',
      userId: 'user1',
      bookId: 'book1',
    };

    mockPrisma.review.create.mockResolvedValue(dto);

    const result = await service.create(dto);

    expect(mockPrisma.review.create).toHaveBeenCalledWith({
      data: dto,
    });

    expect(result).toEqual(dto);
  });

  it('should return all reviews', async () => {
    const reviews = [
      {
        id: '1',
        rating: 5,
        comment: 'Great',
      },
    ];

    mockPrisma.review.findMany.mockResolvedValue(reviews);

    const result = await service.findAll();

    expect(result).toEqual(reviews);
  });

  it('should return reviews for a book', async () => {
    const reviews = [
      {
        id: '1',
        rating: 4,
        bookId: 'book1',
      },
    ];

    mockPrisma.review.findMany.mockResolvedValue(reviews);

    const result = await service.findByBook('book1');

    expect(result).toEqual(reviews);
  });

  it('should delete a review', async () => {
    const review = { id: '1' };

    mockPrisma.review.delete.mockResolvedValue(review);

    const result = await service.remove('1');

    expect(result).toEqual(review);
  });
});
