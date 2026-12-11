import { Repository } from 'typeorm';
import { Loan } from '../loans/loan.entity';
import { Book } from './book.entity';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
export declare const COVER_DIR: string;
export declare class BooksService {
    private readonly books;
    private readonly loans;
    constructor(books: Repository<Book>, loans: Repository<Loan>);
    findAll(): Promise<any[]>;
    findOne(id: string): Promise<any>;
    create(dto: CreateBookDto, file?: Express.Multer.File): Promise<any>;
    update(id: string, dto: UpdateBookDto, file?: Express.Multer.File): Promise<any>;
    remove(id: string): Promise<{
        message: string;
    }>;
    coverPath(id: string): Promise<string>;
    private findBook;
    private saveCover;
    private deleteCover;
}
