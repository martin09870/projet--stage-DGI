import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Headers from "./Headers";
import { createGroupe } from "../service/api";

export default function CreateGroupe() {
  const [nomGroupe, setNomGroupe] = useState("");
  const [dateDebut, setDateDebut] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Protection de la page
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nomGroupe || !dateDebut) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    try {
      setLoading(true);
      const data = await createGroupe(nomGroupe, dateDebut);
      alert(data.message);
      navigate("/allgroupe"); // ou autre page si tu veux
    } catch (error) {
      alert(error.error || "Erreur lors de la création du groupe");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Headers />

      <div style={styles.container}>
        <h2>Créer un nouveau groupe</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <label>Nom du groupe</label>
          <input
            type="text"
            value={nomGroupe}
            onChange={(e) => setNomGroupe(e.target.value)}
            placeholder="Ex: Groupe Stage 2025"
          />

          <label>Date de début du stage</label>
          <input
            type="date"
            value={dateDebut}
            onChange={(e) => setDateDebut(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Création..." : "Créer le groupe"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    background: "#f9f9f9",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  }
};