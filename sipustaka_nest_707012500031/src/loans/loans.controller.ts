import {
  Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateLoanDto } from './dto/create-loan.dto';
import { UpdateLoanDto } from './dto/update-loan.dto';
import { LoansService } from './loans.service';

// Semua endpoint peminjaman wajib membawa token
@UseGuards(JwtAuthGuard)
@Controller('loans')
export class LoansController {
  constructor(private readonly loans: LoansService) {}

  @Get()
  index() {
    return this.loans.findAll();
  }

  @Get(':id')
  show(@Param('id') id: string) {
    return this.loans.findOne(id);
  }

  @Post()
  store(@Req() req: any, @Body() dto: CreateLoanDto) {
    return this.loans.create(req.user.id, dto);
  }

  @Patch(':id')
  update(@Req() req: any, @Param('id') id: string, @Body() dto: UpdateLoanDto) {
    return this.loans.update(req.user.id, id, dto);
  }

  @Delete(':id')
  destroy(@Req() req: any, @Param('id') id: string) {
    return this.loans.remove(req.user.id, id);
  }
}
