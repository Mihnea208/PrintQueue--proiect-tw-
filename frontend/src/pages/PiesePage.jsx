import { useEffect, useState } from "react";
import PiesaList from "../components/PiesaList.jsx";
import PiesaForm from "../components/PiesaForm.jsx";
import {
  createPiesa,
  deletePiesa,
  fetchPiese,
  fetchProiecte,
  updatePiesa,
} from "../api.js";
import styles from "./PiesePage.module.css";

export default function PiesePage() {
  const [piese, setPiese] = useState([]);
  const [proiecte, setProiecte] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const [datePiese, dateProiecte] = await Promise.all([
          fetchPiese(),
          fetchProiecte(),
        ]);
        if (!ignore) {
          setPiese(datePiese);
          setProiecte(dateProiecte);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleAdd(piesa) {
    const creat = await createPiesa(piesa);
    setPiese((prev) => [creat, ...prev]);
  }

  async function handleToggle(id) {
    const piesa = piese.find((p) => p.id === id);
    try {
      const actualizat = await updatePiesa(id, { printat: !piesa.printat });
      setPiese((prev) => prev.map((p) => (p.id === id ? actualizat : p)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deletePiesa(id);
      setPiese((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const active = piese.filter((p) => !p.printat).length;

  return (
    <div className={styles.grid}>
      <section className="panel">
        <h2>Adaugă piesă</h2>
        <PiesaForm proiecte={proiecte} onSubmit={handleAdd} />
      </section>

      <section className="panel">
        <h2>Coadă de printare</h2>
        <p className={styles.summary}>
          {piese.length} piese, dintre care {active} în așteptare
        </p>

        {loading && (
          <p className="info" data-testid="loading">
            Se încarcă...
          </p>
        )}

        {error && (
          <p className="error" data-testid="error">
            {error}
          </p>
        )}

        {!loading && (
          <PiesaList
            piese={piese}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        )}
      </section>
    </div>
  );
}