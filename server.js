// server.js — Servidor Express de Lunaria.
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { store, modo, init } from "./db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function fechaISOValida(valor) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false;
  const fecha = new Date(`${valor}T00:00:00Z`);
  return !Number.isNaN(fecha.getTime()) && fecha.toISOString().slice(0, 10) === valor;
}

// ---- API REST ----

app.get("/api/periodos", async (_req, res) => {
  try {
    res.json(await store.listar());
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "No se pudieron obtener los registros" });
  }
});

app.post("/api/periodos", async (req, res) => {
  try {
    const { fecha_inicio, duracion, nota } = req.body;
    if (!fecha_inicio || !fechaISOValida(fecha_inicio)) {
      return res.status(400).json({ error: "La fecha de inicio es obligatoria (formato AAAA-MM-DD)" });
    }
    const hoy = new Date().toISOString().slice(0, 10);
    if (fecha_inicio > hoy) {
      return res.status(400).json({ error: "La fecha de inicio no puede estar en el futuro" });
    }
    const dur = Number(duracion) || 5;
    if (dur < 1 || dur > 15) {
      return res.status(400).json({ error: "La duración debe estar entre 1 y 15 días" });
    }
    const existentes = await store.listar();
    if (existentes.some((p) => p.fecha_inicio === fecha_inicio)) {
      return res.status(409).json({ error: "Ya existe un periodo registrado en esa fecha" });
    }
    const registro = await store.crear({ fecha_inicio, duracion: dur, nota });
    res.status(201).json(registro);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "No se pudo registrar el periodo" });
  }
});

app.delete("/api/periodos/:id", async (req, res) => {
  try {
    const ok = await store.eliminar(req.params.id);
    if (!ok) return res.status(404).json({ error: "Registro no encontrado" });
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "No se pudo eliminar el registro" });
  }
});

app.get("/api/health", (_req, res) => res.json({ ok: true, modo }));

init()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Lunaria corriendo en http://localhost:${PORT}`);
      console.log(`Almacenamiento: ${modo}`);
    });
  })
  .catch((err) => {
    console.error("Error al iniciar la base de datos:", err);
    process.exit(1);
  });
