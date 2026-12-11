export declare const STATUS_PINJAM: string[];
export declare const FORMAT_TANGGAL: RegExp;
export declare const emptyToNull: ({ value }: {
    value: any;
}) => any;
export declare class CreateLoanDto {
    book_id: number;
    tanggal_pinjam: string;
    tanggal_kembali?: string | null;
    status?: string;
}
