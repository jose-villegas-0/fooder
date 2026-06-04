import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

/**
 * Cliente Drizzle (Postgres). Sin tablas de negocio todavía — el schema del
 * foso de datos (pares etiqueta→fórmula validados) se define en tareas futuras.
 */
const connectionString = process.env.DATABASE_URL ?? "";

export const sql = connectionString ? postgres(connectionString) : undefined;
export const db = sql ? drizzle(sql) : undefined;
