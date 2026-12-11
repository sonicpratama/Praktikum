import { UnprocessableEntityException } from '@nestjs/common';
import { memoryStorage } from 'multer';
import { extname } from 'path';

export const COVER_MAX_BYTES = 2 * 1024 * 1024; // 2 MB
const ALLOWED_EXT = ['.jpg', '.jpeg', '.png'];
const ALLOWED_MIME = ['image/jpeg', 'image/png'];

// File disimpan di memori dulu; baru ditulis ke disk setelah data lolos validasi
export const coverUploadOptions = {
  storage: memoryStorage(),
  limits: { fileSize: COVER_MAX_BYTES },
  fileFilter: (_req: any, file: Express.Multer.File, cb: any) => {
    const ext = extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXT.includes(ext) || !ALLOWED_MIME.includes(file.mimetype)) {
      const message = 'Format sampul harus jpg, jpeg, atau png.';
      return cb(
        new UnprocessableEntityException({ message, errors: { cover: [message] } }),
        false,
      );
    }
    cb(null, true);
  },
};
