"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.coverUploadOptions = exports.COVER_MAX_BYTES = void 0;
const common_1 = require("@nestjs/common");
const multer_1 = require("multer");
const path_1 = require("path");
exports.COVER_MAX_BYTES = 2 * 1024 * 1024;
const ALLOWED_EXT = ['.jpg', '.jpeg', '.png'];
const ALLOWED_MIME = ['image/jpeg', 'image/png'];
exports.coverUploadOptions = {
    storage: (0, multer_1.memoryStorage)(),
    limits: { fileSize: exports.COVER_MAX_BYTES },
    fileFilter: (_req, file, cb) => {
        const ext = (0, path_1.extname)(file.originalname).toLowerCase();
        if (!ALLOWED_EXT.includes(ext) || !ALLOWED_MIME.includes(file.mimetype)) {
            const message = 'Format sampul harus jpg, jpeg, atau png.';
            return cb(new common_1.UnprocessableEntityException({ message, errors: { cover: [message] } }), false);
        }
        cb(null, true);
    },
};
//# sourceMappingURL=cover-upload.js.map