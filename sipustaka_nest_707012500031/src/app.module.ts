import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { BooksModule } from './books/books.module';
import { Book } from './books/book.entity';
import { Loan } from './loans/loan.entity';
import { LoansModule } from './loans/loans.module';
import { SeedService } from './seed/seed.service';
import { User } from './users/user.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get('DB_HOST'),
        port: Number(config.get('DB_PORT') ?? 3306),
        username: config.get('DB_USERNAME'),
        password: config.get('DB_PASSWORD'),
        database: config.get('DB_DATABASE'),
        entities: [User, Book, Loan],
        synchronize: true, // tabel dibuat otomatis (cukup untuk praktikum)
      }),
    }),
    TypeOrmModule.forFeature([User, Book, Loan]),
    AuthModule,
    BooksModule,
    LoansModule,
  ],
  providers: [SeedService],
})
export class AppModule {}
