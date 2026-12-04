import { Module } from '@nestjs/common';

import { AuthModule } from './auth/auth.module';
import { BooksModule } from './books/books.module';
import { GenresModule } from './genres/genres.module';
import { BorrowRequestsModule } from './borrow-requests/borrow-requests.module';
import { BookingsModule } from './bookings/bookings.module';
import { ReviewsModule } from './reviews/reviews.module';

@Module({
  imports: [
    AuthModule,
    BooksModule,
    GenresModule,
    BorrowRequestsModule,
    BookingsModule,
    ReviewsModule,
  ],
})
export class AppModule {}
