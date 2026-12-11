import {
  Body, Controller, Delete, Get, HttpCode, Param, Patch, Post,
  Res, UploadedFile, UseGuards, UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BooksService } from './books.service';
import { coverUploadOptions } from './cover-upload';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Controller('books')
export class BooksController {
  constructor(private readonly books: BooksService) {}

  // ---------- Publik ----------
  @Get()
  index() {
    return this.books.findAll();
  }

  @Get(':id')
  show(@Param('id') id: string) {
    return this.books.findOne(id);
  }

  @Get(':id/cover')
  async cover(@Param('id') id: string, @Res() res: Response) {
    const path = await this.books.coverPath(id);
    res.sendFile(path);
  }

  // ---------- Wajib token ----------
  @UseGuards(JwtAuthGuard)
  @Post()
  @UseInterceptors(FileInterceptor('cover', coverUploadOptions))
  store(@Body() dto: CreateBookDto, @UploadedFile() file?: Express.Multer.File) {
    return this.books.create(dto, file);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  @UseInterceptors(FileInterceptor('cover', coverUploadOptions))
  update(
    @Param('id') id: string,
    @Body() dto: UpdateBookDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.books.update(id, dto, file);
  }

  // Method spoofing: POST /books/:id + field _method=PATCH (dipakai React saat upload sampul)
  @UseGuards(JwtAuthGuard)
  @Post(':id')
  @HttpCode(200)
  @UseInterceptors(FileInterceptor('cover', coverUploadOptions))
  updateViaPost(
    @Param('id') id: string,
    @Body() dto: UpdateBookDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.books.update(id, dto, file);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  destroy(@Param('id') id: string) {
    return this.books.remove(id);
  }
}
