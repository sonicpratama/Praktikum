import { Loan } from '../loans/loan.entity';
export declare class User {
    id: number;
    name: string;
    email: string;
    password: string;
    loans: Loan[];
    created_at: Date;
    updated_at: Date;
}
