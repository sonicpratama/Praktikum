"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildValidationPipe = buildValidationPipe;
exports.validationMessage = validationMessage;
exports.unprocessable = unprocessable;
const common_1 = require("@nestjs/common");
function buildValidationPipe() {
    return new common_1.ValidationPipe({
        transform: true,
        whitelist: true,
        exceptionFactory: (validationErrors = []) => {
            const errors = {};
            for (const err of validationErrors) {
                const msgs = Object.entries(err.constraints ?? {});
                if (!msgs.length)
                    continue;
                const pilih = msgs.find(([key]) => key === 'isNotEmpty') ??
                    msgs.find(([key]) => key === 'isInt') ??
                    msgs[0];
                errors[err.property] = [pilih[1]];
            }
            return new common_1.UnprocessableEntityException({
                message: validationMessage(errors),
                errors,
            });
        },
    });
}
function validationMessage(errors) {
    const all = Object.values(errors).flat();
    if (all.length <= 1)
        return all[0] ?? 'Data tidak valid.';
    return `${all[0]} (dan ${all.length - 1} kesalahan lainnya)`;
}
function unprocessable(field, message) {
    return new common_1.UnprocessableEntityException({
        message,
        errors: { [field]: [message] },
    });
}
//# sourceMappingURL=validation.js.map