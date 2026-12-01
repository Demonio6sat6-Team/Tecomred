/**
 * Resetea (o crea) la contraseña del administrador del panel.
 *
 * Uso, desde la carpeta backend:
 *   node scripts/reset-admin-password.mjs
 *
 * Variables de entorno necesarias:
 *   - Conexión MySQL: MYSQL_HOST / MYSQL_USER / MYSQL_PASSWORD / MYSQL_DATABASE
 *     o DATABASE_URL (p. ej. la MySQL pública de Railway) o MYSQL_URL.
 *   - ADMIN_USER        usuario del administrador a resetear (defecto: admin)
 *   - ADMIN_PASSWORD    nueva contraseña (obligatoria)
 *   - ADMIN_EMAIL       correo opcional para el administrador
 *
 * El script actualiza el password_hash con bcrypt (12 rounds) si el
 * administrador existe y lo crea con rol admin si no existe.
 */
import { createRequire } from "node:module";
import { resolve } from "node:path";

const require = createRequire(import.meta.url);
const { createConnection } = require(
  resolve(process.cwd(), "node_modules/mysql2/promise"),
);
const bcrypt = require(resolve(process.cwd(), "node_modules/bcryptjs"));

const env = process.env;
// Acepta tanto los nombres del .env local (MYSQL_HOST...) como los que
// inyecta Railway en el contenedor (MYSQLHOST, MYSQLUSER, ...).
const url = env.DATABASE_URL || env.MYSQL_URL || env.MYSQL_PUBLIC_URL;
const username = (env.ADMIN_USER || "admin").trim().toLowerCase();
const password = env.ADMIN_PASSWORD;
const email = env.ADMIN_EMAIL ? env.ADMIN_EMAIL.trim().toLowerCase() : null;

if (!password || password.length < 8) {
  console.error("❌ Define ADMIN_PASSWORD con al menos 8 caracteres antes de ejecutar este script.");
  process.exit(1);
}

const connection = await createConnection(
  url
    ? { uri: url }
    : {
        host: env.MYSQL_HOST || env.MYSQLHOST || "localhost",
        port: Number(env.MYSQL_PORT || env.MYSQLPORT || 3306),
        user: env.MYSQL_USER || env.MYSQLUSER || "root",
        password: env.MYSQL_PASSWORD || env.MYSQLPASSWORD || "",
        database: env.MYSQL_DATABASE || env.MYSQLDATABASE || "tecomred",
      },
);

try {
  const passwordHash = await bcrypt.hash(password, 12);

  const [existing] = await connection.query(
    "SELECT id FROM administrators WHERE LOWER(username) = ? LIMIT 1",
    [username],
  );

  if (existing.length > 0) {
    await connection.query(
      "UPDATE administrators SET password_hash = ?, is_active = 1 WHERE id = ?",
      [passwordHash, existing[0].id],
    );
    console.log(
      `✅ Contraseña actualizada para el administrador "${username}" (id ${existing[0].id}).`,
    );
  } else {
    await connection.query(
      "INSERT INTO administrators (name, username, email, password_hash, role, is_active) VALUES (?, ?, ?, ?, 'admin', 1)",
      ["Administrador principal", username, email, passwordHash],
    );
    console.log(`✅ Administrador "${username}" creado con rol admin.`);
  }

  console.log("   Ahora puedes iniciar sesión en /logtec con esa contraseña.");
} finally {
  await connection.end();
}
