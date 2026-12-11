"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllExceptionsFilter = void 0;
const common_1 = require("@nestjs/common");
let AllExceptionsFilter = class AllExceptionsFilter {
    catch(exception, host) {
        const res = host.switchToHttp().getResponse();
        if (exception instanceof common_1.PayloadTooLargeException) {
            const message = 'Ukuran sampul maksimal 2 MB.';
            return res.status(422).json({ message, errors: { cover: [message] } });
        }
        if (exception instanceof common_1.HttpException) {
            const status = exception.getStatus();
            const body = exception.getResponse();
            if (typeof body === 'string')
                return res.status(status).json({ message: body });
            const b = body;
            const message = Array.isArray(b.message) ? b.message[0] : b.message;
            const payload = { message: message ?? 'Terjadi kesalahan.' };
            if (b.errors)
                payload.errors = b.errors;
            return res.status(status).json(payload);
        }
        console.error(exception);
        return res
            .status(common_1.HttpStatus.INTERNAL_SERVER_ERROR)
            .json({ message: 'Terjadi kesalahan pada server.' });
    }
};
exports.AllExceptionsFilter = AllExceptionsFilter;
exports.AllExceptionsFilter = AllExceptionsFilter = __decorate([
    (0, common_1.Catch)()
], AllExceptionsFilter);
//# sourceMappingURL=all-exceptions.filter.js.map