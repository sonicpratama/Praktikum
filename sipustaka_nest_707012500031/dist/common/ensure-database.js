"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureDatabase = ensureDatabase;
const promise_1 = require("mysql2/promise");
async function ensureDatabase() {
    const host = process.env.DB_HOST ?? '127.0.0.1';
    const port = Number(process.env.DB_PORT ?? 3306);
    const user = process.env.DB_USERNAME ?? 'root';
    const password = process.env.DB_PASSWORD ?? '';
    const database = process.env.DB_DATABASE ?? 'sipustaka_nest';
    try {
        const conn = await (0, promise_1.createConnection)({ host, port, user, password });
        await conn.query(`CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
        await conn.end();
        console.log(`Database "${database}" siap dipakai.`);
    }
    catch (err) {
        console.error('\n==============================================');
        console.error('GAGAL TERHUBUNG KE MYSQL');
        if (err.code === 'ECONNREFUSED') {
            console.error('MySQL belum menyala. Buka XAMPP/Laragon lalu klik Start pada MySQL.');
        }
        else if (err.code === 'ER_ACCESS_DENIED_ERROR') {
            console.error('Username/password MySQL salah. Periksa DB_USERNAME dan DB_PASSWORD di file .env');
        }
        else {
            console.error(err.message);
        }
        console.error('==============================================\n');
        process.exit(1);
    }
}
//# sourceMappingURL=ensure-database.js.map