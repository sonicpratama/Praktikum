import { CreateLoanDto } from './dto/create-loan.dto';
import { UpdateLoanDto } from './dto/update-loan.dto';
import { LoansService } from './loans.service';
export declare class LoansController {
    private readonly loans;
    constructor(loans: LoansService);
    index(): Promise<{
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
    show(id: string): Promise<{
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
    store(req: any, dto: CreateLoanDto): Promise<{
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
    update(req: any, id: string, dto: UpdateLoanDto): Promise<{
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
    destroy(req: any, id: string): Promise<{
        message: string;
    }>;
}
