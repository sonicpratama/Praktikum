import { UnprocessableEntityException, ValidationError, ValidationPipe } from '@nestjs/common';

// Mengubah error class-validator menjadi { message, errors } berstatus 422 (sama seperti Laravel)
export function buildValidationPipe() {
  return new ValidationPipe({
    transform: true,
    whitelist: true, // field asing (mis. _method) dibuang
    exceptionFactory: (validationErrors: ValidationError[] = []) => {
      const errors: Record<string, string[]> = {};
      for (const err of validationErrors) {
        const msgs = Object.entries(err.constraints ?? {});
        if (!msgs.length) continue;
        // Satu pesan per field: utamakan "wajib diisi", lalu "harus angka"
        const pilih =
          msgs.find(([key]) => key === 'isNotEmpty') ??
          msgs.find(([key]) => key === 'isInt') ??
          msgs[0];
        errors[err.property] = [pilih[1]];
      }
      return new UnprocessableEntityException({
        message: validationMessage(errors),
        errors,
      });
    },
  });
}

export function validationMessage(errors: Record<string, string[]>): string {
  const all = Object.values(errors).flat();
  if (all.length <= 1) return all[0] ?? 'Data tidak valid.';
  return `${all[0]} (dan ${all.length - 1} kesalahan lainnya)`;
}

export function unprocessable(field: string, message: string) {
  return new UnprocessableEntityException({
    message,
    errors: { [field]: [message] },
  });
}
