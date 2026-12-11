import { Repository } from 'typeorm';
import { Book } from '../books/book.entity';
import { CreateLoanDto } from './dto/create-loan.dto';
import { UpdateLoanDto } from './dto/update-loan.dto';
import { Loan } from './loan.entity';
export declare class LoansService {
    private readonly loans;
    private readonly books;
    constructor(loans: Repository<Loan>, books: Repository<Book>);
    findAll(): Promise<{
        book: any;
        user: {
            id: number;
            name: string;
        } | null;
        id: number;
        book_id: number;
        user_id: number;
        tanggal_pinjam: string;
        tanggal_kembali: string | null;
        status: string;
        created_at: Date;
        updated_at: Date;
    }[]>;
    findOne(id: string): Promise<{
        book: any;
        user: {
            id: number;
            name: string;
        } | null;
        id: number;
        book_id: number;
        user_id: number;
        tanggal_pinjam: string;
        tanggal_kembali: string | null;
        status: string;
        created_at: Date;
        updated_at: Date;
    }>;
    create(userId: number, dto: CreateLoanDto): Promise<{
        book: any;
        user: {
            id: number;
            name: string;
        } | null;
        id: number;
        book_id: number;
        user_id: number;
        tanggal_pinjam: string;
        tanggal_kembali: string | null;
        status: string;
        created_at: Date;
        updated_at: Date;
    }>;
    update(userId: number, id: string, dto: UpdateLoanDto): Promise<{
        book: any;
        user: {
            id: number;
            name: string;
        } | null;
        id: number;
        book_id: number;
        user_id: number;
        tanggal_pinjam: string;
        tanggal_kembali: string | null;
        status: string;
        created_at: Date;
        updated_at: Date;
    }>;
    remove(userId: number, id: string): Promise<{
        message: string;
    }>;
    private assertBookExists;
    private assertTanggal;
    private findLoan;
    private findOwnedLoan;
}
