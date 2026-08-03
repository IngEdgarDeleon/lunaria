// db.js — Capa de datos de Lunaria.
// Si existe DATABASE_URL (Railway) usa PostgreSQL.
// Si no existe (tu PC, para probar rápido), usa almacenamiento en memoria.

import pg from "pg";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const { Pool } = pg;
const hasDatabase = Boolean(process.env.DATABASE_URL);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const archivoDatos = path.join(__dirname, "data", "periodos.json");

let pool = null;
if (hasDatabase) {
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }, // Railway requiere SSL
  });
}

// -------------------- Modo PostgreSQL --------------------

async function initPostgres() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS periodos (
      id           SERIAL PRIMARY KEY,
      fecha_inicio DATE NOT NULL,
      duracion     INTEGER NOT NULL DEFAULT 5,
      nota         TEXT,
      creada_en    TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `);
}

const postgresStore = {
  async listar() {
    const { rows } = await pool.query(
      "SELECT id, to_char(fecha_inicio,'YYYY-MM-DD') AS fecha_inicio, duracion, nota FROM periodos ORDER BY fecha_inicio DESC"
    );
    return rows;
  },
  async crear({ fecha_inicio, duracion, nota }) {
    const { rows } = await pool.query(
      `INSERT INTO periodos (fecha_inicio, duracion, nota)
       VALUES ($1, $2, $3)
       RETURNING id, to_char(fecha_inicio,'YYYY-MM-DD') AS fecha_inicio, duracion, nota`,
      [fecha_inicio, duracion || 5, nota || null]
    );
    return rows[0];
  },
  async eliminar(id) {
    const { rowCount } = await pool.query("DELETE FROM periodos WHERE id = $1", [id]);
    return rowCount > 0;
  },
};

// -------------------- Modo archivo local --------------------

async function leerArchivo() {
  try {
    return JSON.parse(await fs.readFile(archivoDatos, "utf8"));
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
    await fs.mkdir(path.dirname(archivoDatos), { recursive: true });
    await fs.writeFile(archivoDatos, "[]\n", "utf8");
    return [];
  }
}

async function guardarArchivo(registros) {
  await fs.writeFile(archivoDatos, `${JSON.stringify(registros, null, 2)}\n`, "utf8");
}

const archivoStore = {
  async listar() {
    const registros = await leerArchivo();
    return registros.sort((a, b) => b.fecha_inicio.localeCompare(a.fecha_inicio));
  },
  async crear({ fecha_inicio, duracion, nota }) {
    const registros = await leerArchivo();
    const siguienteId = registros.reduce((max, r) => Math.max(max, Number(r.id) || 0), 0) + 1;
    const registro = { id: siguienteId, fecha_inicio, duracion: duracion || 5, nota: nota || null };
    registros.push(registro);
    await guardarArchivo(registros);
    return registro;
  },
  async eliminar(id) {
    const registros = await leerArchivo();
    const actualizados = registros.filter((r) => r.id !== Number(id));
    if (actualizados.length === registros.length) return false;
    await guardarArchivo(actualizados);
    return true;
  },
};

// -------------------- Selección de modo --------------------

export const store = hasDatabase ? postgresStore : archivoStore;
export const modo = hasDatabase ? "PostgreSQL" : "archivo local";

export async function init() {
  if (hasDatabase) await initPostgres();
}
