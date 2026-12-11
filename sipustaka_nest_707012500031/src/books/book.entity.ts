import {
  Column, CreateDateColumn, Entity, OneToMany,
  PrimaryGeneratedColumn, UpdateDateColumn,
} from 'typeorm';
import { Loan } from '../loans/loan.entity';

@Entity('books')
export class Book {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  judul: string;

  @Column({ length: 150 })
  penulis: string;

  @Column({ length: 150 })
  penerbit: string;

  @Column({ type: 'smallint', unsigned: true })
  tahun_terbit: number;

  @Column({ type: 'int', unsigned: true, default: 0 })
  stok: number;

  // nama file sampul di folder uploads/covers (tidak dikirim ke client)
  @Column({ type: 'varchar', nullable: true })
  cover: string | null;

  @OneToMany(() => Loan, (loan) => loan.book)
  loans: Loan[];

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;
}
