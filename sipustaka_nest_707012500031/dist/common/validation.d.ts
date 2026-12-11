import { UnprocessableEntityException, ValidationPipe } from '@nestjs/common';
export declare function buildValidationPipe(): ValidationPipe;
export declare function validationMessage(errors: Record<string, string[]>): string;
export declare function unprocessable(field: string, message: string): UnprocessableEntityException;
