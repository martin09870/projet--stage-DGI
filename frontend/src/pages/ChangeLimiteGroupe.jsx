import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { changeLimiteGroupe } from "../service/api";
import { toast } from "react-toastify";
import Headers from "./Headers";

export default function ChangeLimiteGroupe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [limite, setLimite] = useState("");
  const [loading, setLoading] = useState(false);
 

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!limite || limite <= 0) {
      toast.error("La limite doit être un entier positif");
      return;
    }

    try {
      setLoading(true);
      await changeLimiteGroupe(parseInt(id), parseInt(limite));
      toast.success("Limite du groupe modifiée avec succès");
      navigate(`/groupebyid/${id}`);
    } catch (error) {
      const errMsg = error?.response?.data?.message ||
      error?.response?.data ||
      error?.message ||
      "Erreur lors de la modification"
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Headers />
      <div className="form-container">
        <h2>Modifier la limite du groupe</h2>

        <form onSubmit={handleSubmit}>
          <label>Nouvelle limite</label>
          <input
            type="number"
            min="1"
            value={limite}
            onChange={(e) => setLimite(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Modification..." : "Modifier"}
          </button>
        </form>
      </div>
    </div>
  );
}