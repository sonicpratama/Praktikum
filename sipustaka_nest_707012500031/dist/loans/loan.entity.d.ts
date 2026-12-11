import { Book } from '../books/book.entity';
import { User } from '../users/user.entity';
export declare class Loan {
    id: number;
    book_id: number;
    user_id: number;
    book: Book;
    user: User;
    tanggal_pinjam: string;
    tanggal_kembali: string | null;
    status: string;
    created_at: Date;
    updated_at: Date;
}
