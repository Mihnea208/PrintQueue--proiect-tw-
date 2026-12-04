import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PiesaForm from "../components/PiesaForm.jsx";
import {
  deletePiesa,
  fetchPiesa,
  fetchProiecte,
  updatePiesa,
} from "../api.js";
import styles from "./PiesaDetaliuPage.module.css";

export default function PiesaDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [piesa, setPiesa] = useState(null);
  const [proiecte, setProiecte] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;
    Promise.all([fetchPiesa(id), fetchProiecte()])
      .then(([datePiesa, dateProiecte]) => {
        if (!ignore) {
          setPiesa(datePiesa);
          setProiecte(dateProiecte);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  async function handleSave(modificari) {
    const actualizat = await updatePiesa(piesa.id, modificari);
    setPiesa(actualizat);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Ștergi "${piesa.titlu}"?`)) return;
    try {
      await deletePiesa(piesa.id);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se încarcă...
      </p>
    );
  }

  if (error && !piesa) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Piesa nu a putut fi încărcată: {error}
        </p>
        <Link to="/">Înapoi la listă</Link>
      </section>
    );
  }

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>
        Înapoi la listă
      </Link>

      {editare ? (
        <>
          <h2>Editează piesă</h2>
          <PiesaForm
            proiecte={proiecte}
            initial={piesa}
            onSubmit={handleSave}
            submitLabel="Salvează"
            resetDupaSalvare={false}
            arataStatus
          />
          <button className={styles.cancel} onClick={() => setEditare(false)}>
            Renunță
          </button>
        </>
      ) : (
        <>
          <h2
            className={piesa.printat ? styles.done : undefined}
            data-testid="detail-title"
          >
            {piesa.titlu}
          </h2>

          <dl className={styles.fields}>
            <dt>Material</dt>
            <dd>
              <span className={`badge badge-${piesa.material.toLowerCase()}`}>
                {piesa.material}
              </span>
            </dd>
            <dt>Proiect</dt>
            <dd>{piesa.proiect_nume ?? "Fără proiect"}</dd>
            <dt>Durată estimată</dt>
            <dd>{piesa.durata} ore</dd>
            <dt>Gramaj estimat</dt>
            <dd>{piesa.gramaj} g</dd>
            <dt>Status</dt>
            <dd>{piesa.printat ? "Printat" : "În așteptare"}</dd>
            <dt>Creat la</dt>
            <dd>{new Date(piesa.created_at).toLocaleString("ro-RO")}</dd>
          </dl>

          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <button
              className="btn"
              onClick={() => setEditare(true)}
              data-testid="detail-edit"
            >
              Editează
            </button>
            <button
              className="btn-danger"
              onClick={handleDelete}
              data-testid="detail-delete"
            >
              Șterge
            </button>
          </div>
        </>
      )}
    </section>
  );
}