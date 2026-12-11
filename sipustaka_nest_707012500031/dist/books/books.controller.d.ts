import type { Response } from 'express';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
export declare class BooksController {
    private readonly books;
    constructor(books: BooksService);
    index(): Promise<any[]>;
    show(id: string): Promise<any>;
    cover(id: string, res: Response): Promise<void>;
    store(dto: CreateBookDto, file?: Express.Multer.File): Promise<any>;
    update(id: string, dto: UpdateBookDto, file?: Express.Multer.File): Promise<any>;
    updateViaPost(id: string, dto: UpdateBookDto, file?: Express.Multer.File): Promise<any>;
    destroy(id: string): Promise<{
        message: string;
    }>;
}
