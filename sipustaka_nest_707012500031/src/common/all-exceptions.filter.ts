import {
  ArgumentsHost, Catch, ExceptionFilter, HttpException,
  HttpStatus, PayloadTooLargeException,
} from '@nestjs/common';
import { Response } from 'express';

// Semua error dikirim dalam format { message, errors? } seperti Laravel
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse<Response>();

    // File > 2 MB (ditolak multer) -> 422 dengan pesan di field cover
    if (exception instanceof PayloadTooLargeException) {
      const message = 'Ukuran sampul maksimal 2 MB.';
      return res.status(422).json({ message, errors: { cover: [message] } });
    }

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const body = exception.getResponse();
      if (typeof body === 'string') return res.status(status).json({ message: body });

      const b = body as Record<string, any>;
      const message = Array.isArray(b.message) ? b.message[0] : b.message;
      const payload: Record<string, any> = { message: message ?? 'Terjadi kesalahan.' };
      if (b.errors) payload.errors = b.errors;
      return res.status(status).json(payload);
    }

    console.error(exception);
    return res
      .status(HttpStatus.INTERNAL_SERVER_ERROR)
      .json({ message: 'Terjadi kesalahan pada server.' });
  }
}
