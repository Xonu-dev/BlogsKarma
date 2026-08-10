/**
 * Run this script once to create an admin user in the database.
 *
 * Usage:
 *   npx tsx scripts/seed-admin.ts
 *
 * Or compile and run:
 *   npx ts-node scripts/seed-admin.ts
 *
 * It will create (or update) an admin with:
 *   email: admin@karmaayurveda.com
 *   password: admin123
 *
 * Change these values in the constants below before running.
 */

import bcrypt from 'bcryptjs';
import mysql from 'mysql2/promise';

const EMAIL = 'admin@karmaayurveda.com';
const PASSWORD = 'admin123';
const NAME = 'Admin';

async function main() {
  const pool = mysql.createPool({
    host: process.env.MYSQL_HOST || 'localhost',
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '',
    database: process.env.MYSQL_DATABASE || 'karma_ayurveda',
    waitForConnections: true,
    connectionLimit: 5,
  });

  const hash = await bcrypt.hash(PASSWORD, 10);
  const id = crypto.randomUUID();

  try {
    await pool.query(
      `INSERT INTO admins (id, email, password_hash, name)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), name = VALUES(name)`,
      [id, EMAIL, hash, NAME]
    );
    console.log(`Admin user created/updated: ${EMAIL}`);
  } catch (err) {
    console.error('Failed to create admin:', err);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

main();
