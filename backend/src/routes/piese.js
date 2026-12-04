import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaPiesa } from "../validation.js";

const router = Router();
const DEMO_USER_ID = 1;

const SELECT_PIESA = `
  SELECT p.id, p.titlu, p.printat, p.material, p.durata, p.gramaj,
         p.proiect_id, pr.nume AS proiect_nume, p.created_at
  FROM piese p
  LEFT JOIN proiecte pr ON pr.id = p.proiect_id
`;

function mapPiesa(row) {
  return {
    ...row,
    printat: Boolean(row.printat),
    durata: Number(row.durata),
    gramaj: Number(row.gramaj),
  };
}

async function getPiesa(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_PIESA} WHERE p.id = ? AND p.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapPiesa(rows[0]) : null;
}

async function loadPiesa(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const piesa = await getPiesa(id, DEMO_USER_ID);
  if (!piesa) {
    res.status(404).json({ error: "Piesa nu există" });
    return null;
  }
  return piesa;
}

// GET /piese
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_PIESA} WHERE p.user_id = ? ORDER BY p.printat ASC, p.created_at DESC, p.id DESC`,
    [DEMO_USER_ID]
  );
  res.json(rows.map(mapPiesa));
});

// GET /piese/:id
router.get("/:id", async (req, res) => {
  const piesa = await loadPiesa(req, res);
  if (piesa) res.json(piesa);
});

// POST /piese
router.post("/", async (req, res) => {
  const { erori, date } = valideazaPiesa(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const [result] = await pool.query(
    `INSERT INTO piese (user_id, proiect_id, titlu, printat, material, durata, gramaj)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [DEMO_USER_ID, date.proiect_id, date.titlu, date.printat, date.material, date.durata, date.gramaj]
  );
  res.status(201).json(await getPiesa(result.insertId, DEMO_USER_ID));
});

// PATCH /piese/:id
router.patch("/:id", async (req, res) => {
  const piesa = await loadPiesa(req, res);
  if (!piesa) return;
  const { erori, date } = valideazaPiesa(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const coloane = Object.keys(date);
  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }
  const set = coloane.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE piese SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), piesa.id, DEMO_USER_ID]
  );
  res.json(await getPiesa(piesa.id, DEMO_USER_ID));
});

// DELETE /piese/:id
router.delete("/:id", async (req, res) => {
  const piesa = await loadPiesa(req, res);
  if (!piesa) return;
  await pool.query("DELETE FROM piese WHERE id = ? AND user_id = ?", [
    piesa.id,
    DEMO_USER_ID,
  ]);
  res.status(204).end();
});

export default router;