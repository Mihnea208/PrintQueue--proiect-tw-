import { useState } from "react";
import { MATERIALE } from "../constants.js";
import styles from "./PiesaForm.module.css";

const TITLU_MAX = 100;
const GOL = {
  titlu: "",
  material: "PLA",
  durata: 2,
  gramaj: 50,
  proiect_id: null,
  printat: false,
};

export default function PiesaForm({
  proiecte = [],
  initial = GOL,
  onSubmit,
  submitLabel = "Adaugă piesă",
  resetDupaSalvare = true,
  arataStatus = false,
}) {
  const [titlu, setTitlu] = useState(initial.titlu);
  const [material, setMaterial] = useState(initial.material);
  const [durata, setDurata] = useState(initial.durata);
  const [gramaj, setGramaj] = useState(initial.gramaj);
  const [proiectId, setProiectId] = useState(initial.proiect_id ?? null);
  const [printat, setPrintat] = useState(Boolean(initial.printat));
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const t = titlu.trim();
    if (t === "") return "Titlul este obligatoriu.";
    if (t.length > TITLU_MAX) return `Titlul are maximum ${TITLU_MAX} de caractere.`;
    if (Number(durata) <= 0) return "Durata trebuie să fie un număr pozitiv.";
    if (Number(gramaj) <= 0) return "Gramajul trebuie să fie un număr pozitiv.";
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setEroare("");
    setTrimite(true);
    try {
      await onSubmit({
        titlu: titlu.trim(),
        material,
        durata: Number(durata),
        gramaj: Number(gramaj),
        proiect_id: proiectId,
        printat,
      });
      if (resetDupaSalvare) {
        setTitlu(GOL.titlu);
        setMaterial(GOL.material);
        setDurata(GOL.durata);
        setGramaj(GOL.gramaj);
        setProiectId(GOL.proiect_id);
        setPrintat(GOL.printat);
      }
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
      <label>
        Titlu piesă
        <input
          type="text"
          value={titlu}
          onChange={(e) => setTitlu(e.target.value)}
          placeholder="Ex: Carcasă senzor v3"
          maxLength={TITLU_MAX}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
        />
      </label>

      <label>
        Material
        <select
          value={material}
          onChange={(e) => setMaterial(e.target.value)}
          data-testid="form-material"
        >
          {MATERIALE.map((m) => {
            const val = typeof m === "string" ? m : m.value;
            const lbl = typeof m === "string" ? m : m.label;
            return (
              <option key={val} value={val}>
                {lbl}
              </option>
            );
          })}
        </select>
      </label>

      <label>
        Durată estimată (ore)
        <input
          type="number"
          step="0.5"
          min="0.5"
          value={durata}
          onChange={(e) => setDurata(e.target.value)}
          data-testid="form-durata"
        />
      </label>

      <label>
        Gramaj estimat (g)
        <input
          type="number"
          min="1"
          value={gramaj}
          onChange={(e) => setGramaj(e.target.value)}
          data-testid="form-gramaj"
        />
      </label>

      <label>
        Proiect
        <select
          value={proiectId ?? ""}
          onChange={(e) =>
            setProiectId(e.target.value === "" ? null : Number(e.target.value))
          }
          data-testid="form-proiect_id"
        >
          <option value="">Fără proiect</option>
          {proiecte.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nume}
            </option>
          ))}
        </select>
      </label>

      {arataStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={printat}
            onChange={(e) => setPrintat(e.target.checked)}
            data-testid="form-printat"
          />
          Printat
        </label>
      )}

      {eroare && (
        <p className="error" data-testid="form-error">
          {eroare}
        </p>
      )}

      <button type="submit" className="btn" disabled={trimite} data-testid="form-submit">
        {trimite ? "Se salvează..." : submitLabel}
      </button>
    </form>
  );
}