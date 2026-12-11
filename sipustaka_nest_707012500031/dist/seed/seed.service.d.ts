import { OnApplicationBootstrap } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Book } from '../books/book.entity';
import { Loan } from '../loans/loan.entity';
import { User } from '../users/user.entity';
export declare class SeedService implements OnApplicationBootstrap {
    private readonly users;
    private readonly books;
    private readonly loans;
    constructor(users: Repository<User>, books: Repository<Book>, loans: Repository<Loan>);
    onApplicationBootstrap(): Promise<void>;
}
