import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { changeDateGroupe } from "../service/api";
import { toast } from "react-toastify";
import Headers from "./Headers";

export default function ChangeDateGroupe() {
  const { id } = useParams(); // id_groupe
  const navigate = useNavigate();

  const [dateDebut, setDateDebut] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!dateDebut) {
      toast.error("Veuillez choisir une date");
      return;
    }

    try {
      setLoading(true);
      await changeDateGroupe(id, dateDebut);

      toast.success("Date du groupe modifiée avec succès");
      navigate(`/groupebyid/${id}`);
    } catch (err) {
      console.error(err);
      toast.error(err?.message || "Erreur lors de la modification");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
    <Headers />
    <div className="form-container">

    <div className="container" style={{ maxWidth: 500, margin: "40px auto" }}>
      <h2>Modifier la date de début du stage</h2>

      <form onSubmit={handleSubmit}>
        <label>Nouvelle date de début</label>
        <input
          type="date"
          value={dateDebut}
          onChange={(e) => setDateDebut(e.target.value)}
          className="form-control"
          required
        />

        <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? "Modification..." : "Modifier"}
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn btn-secondary"
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
    </div>
    </div>
  );
}