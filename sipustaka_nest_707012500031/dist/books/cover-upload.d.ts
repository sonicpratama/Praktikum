export declare const COVER_MAX_BYTES: number;
export declare const coverUploadOptions: {
    storage: import("multer").StorageEngine;
    limits: {
        fileSize: number;
    };
    fileFilter: (_req: any, file: Express.Multer.File, cb: any) => any;
};
