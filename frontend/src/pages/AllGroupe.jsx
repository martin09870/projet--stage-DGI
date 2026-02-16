import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { getAllGroupes } from "../service/api"; 
import Headers from "./Headers";
import Navbar from "../components/Navbar";

export default function AllGroupe() {
  const navigate = useNavigate();

  const [groupes, setGroupes] = useState([]);
  const [loading, setLoading] = useState(false);

  // ----------- Récupération des groupes -----------
  const fetchGroupes = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAllGroupes();
      setGroupes(data);
    } catch (err) {
      console.error("Erreur fetchGroupes:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGroupes();
  }, [fetchGroupes]);

  // ----------- Redirection vers détail groupe -----------
  const goToDetails = (id_groupe) => {
    navigate(`/groupebyid/${id_groupe}`);
  };

  return (
    <div>
      <Headers />
      <Navbar />
      <button
              onClick={() => navigate("/creategroupe")}
              style={{
                background: "#007bff",
                color: "#fff",
                padding: "8px 14px",
                borderRadius: "4px",
                border: "none",
                cursor: "pointer"
              }}
            >
              ➕ Créer un nouveau groupe
            </button>

      <div className="alldiv">
        <h2 className="titrec">Liste des Groupes</h2>

        {/* --------- Liste des groupes --------- */}
        {loading ? (
          <p style={{ textAlign: "center" }}>Chargement...</p>
        ) : groupes.length === 0 ? (
          <p style={{ textAlign: "center" }}>Aucun groupe trouvé</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            {groupes.map((g) => (
              <div
                key={g.id_groupe}
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: "10px",
                  padding: "15px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "15px",
                }}
              >
                {/* Infos groupe */}
                <div style={{ flex: 1 }}>
                  <p><strong>Nom du groupe :</strong> {g.nom_groupe}</p>
                  <p>
                    <strong>Date début stage :</strong>{" "}
                    {g.date_debut_stage
                      ? new Date(g.date_debut_stage).toLocaleDateString()
                      : "—"}
                  </p>
                  <p>
                    <strong>Nombre de candidatures :</strong>{" "}
                    <span className="gras">
                      {Number(g.nb_candidatures || 0)}
                    </span>
                  </p>
                </div>

                {/* Bouton voir + */}
                <div>
                  <button onClick={() => goToDetails(g.id_groupe)} className="button_Voir">
                    Voir +
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}