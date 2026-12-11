"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const all_exceptions_filter_1 = require("./common/all-exceptions.filter");
const ensure_database_1 = require("./common/ensure-database");
const validation_1 = require("./common/validation");
async function bootstrap() {
    await (0, ensure_database_1.ensureDatabase)();
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.setGlobalPrefix('api');
    app.useGlobalPipes((0, validation_1.buildValidationPipe)());
    app.useGlobalFilters(new all_exceptions_filter_1.AllExceptionsFilter());
    app.enableCors({
        origin: [process.env.FRONTEND_URL ?? 'http://localhost:5173'],
        methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Accept', 'Authorization'],
    });
    const port = process.env.PORT ?? 3000;
    await app.listen(port);
    console.log(`SiPustaka API berjalan di http://localhost:${port}/api`);
}
bootstrap();
//# sourceMappingURL=main.js.map