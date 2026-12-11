import { Loan } from '../loans/loan.entity';
export declare class Book {
    id: number;
    judul: string;
    penulis: string;
    penerbit: string;
    tahun_terbit: number;
    stok: number;
    cover: string | null;
    loans: Loan[];
    created_at: Date;
    updated_at: Date;
}
