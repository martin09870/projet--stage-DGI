import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { getAllCandidatures, exportAllCandidatsPDF, exportAllCandidatsExcel } from "../service/api";
import Headers from "./Headers";

import Navbar from '../components/Navbar';

export default function AllCandidature() {
  const navigate = useNavigate();
  const [candidatures, setCandidatures] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({
    statut: "",
    trie: "tous",
    motcle: "",
  });
  const [loading, setLoading] = useState(false);


  // ----------- Récupération des candidatures -----------
  const fetchCandidatures = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAllCandidatures({ ...filters, page });
      setCandidatures(data.data);
      setTotalPages(data.totalPages);
    } catch (err) {
      console.error("Erreur fetchCandidatures:", err);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    fetchCandidatures();
  }, [fetchCandidatures]);

  // ----------- Gestion des filtres -----------
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
    setPage(1); // revenir à la page 1 quand filtre change
  };

  // ----------- Redirection vers la page de détails -----------
  const goToDetails = (id_candidature) => {
    navigate(`/candidature/${id_candidature}`);
  };




const handleExportExcel = async () => {
  try {
    const res = await exportAllCandidatsExcel(filters);
    const url = window.URL.createObjectURL(new Blob([res]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "candidatures.xlsx");
    document.body.appendChild(link);
    link.click();
  } catch (err) { console.error(err); }
};

const handleExportPDF = async () => {
  try {
    const res = await exportAllCandidatsPDF(filters);
    const url = window.URL.createObjectURL(new Blob([res]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "candidatures.pdf");
    document.body.appendChild(link);
    link.click();
  } catch (err) { console.error(err); }
};




 

  return (
    <div className="allCand">
     <Headers /> 
     <Navbar />
    <div className="alldiv">
      <h2 className="titrec">Liste des Candidatures</h2>

      {/* --------- Formulaire filtres --------- */}
      <div className="div-formulaire-filtre">
        <label>
          Statut:{" "}
          <select name="statut" value={filters.statut} onChange={handleFilterChange}>
            <option value="">Tous</option>
            <option value="accepté">Accepté</option>
            <option value="refusé">Refusé</option>
            <option value="En attente">En attente</option>
          </select>
        </label>
        <label style={{ marginLeft: "20px" }}>
          Trier par:{" "}
          <select name="trie" value={filters.trie} onChange={handleFilterChange}>
            <option value="tous">Par défaut</option>
            <option value="niveau">Niveau</option>
            <option value="experience">Expérience</option>
            <option value="formation">Formation</option>
            <option value="date">Date</option>
          </select>
        </label>
        <label style={{ marginLeft: "20px" }}>
          Recherche:{" "}
          <input
            type="text"
            name="motcle"
            value={filters.motcle}
            onChange={handleFilterChange}
            placeholder="Nom, Prénom, email, Université, filiaire"
            className="recherche"
            />
        </label>
      </div>

      {/* --------- Liste des candidatures --------- */}
      {loading ? (
        <p style={{ textAlign: "center" }}>Chargement...</p>
      ) : candidatures.length === 0 ? (
        <p style={{ textAlign: "center" }}>Aucune candidature trouvée</p>
      ) : (
        
        <div>
          <div style={{ marginBottom: "15px", display: "flex", gap: "10px" }}>
            <button onClick={handleExportPDF}>📄 Télécharger en PDF</button>
            <button onClick={handleExportExcel}>📊 Télécharger en Excel</button>
          </div>


          <table className="tableau-candidat">
            <tr>
              <th className="rang">rang</th>
              <th  className="stat">statut</th>
              <th>nom</th>
              <th>prénom</th>
              <th className="niveau">niveau</th>
              <th>université</th>
              <th>Filiaire</th>
              
            </tr>
             {candidatures.map((c, rang) => (
                <tr key={c.id_candidature} onClick={() => goToDetails(c.id_candidature)}>
                  <td className="rang">{(page -1) * 10 + rang + 1}</td>
                  <td className="stat"><span className={`
                      statut ${
                        c.statut === "accepté" 
                        ? "statut-accepter"
                        : c.statut === "refusé" 
                        ? "statut-refuser"
                        : "statut-attente" 
                      }
                    `}> {c.statut } 
                    </span></td>
                  <td className="nom">{c.nom}</td>
                  <td className="nom">{c.prenom}</td>
                  <td className="niveau">{c.niveau_etude}</td>
                  <td className="universite">{c.universite}</td>
                  <td className="filiaire" >{c.filiaire}</td>
                </tr>
          ))}
          </table>
        </div>
      )}
      {/* --------- Pagination --------- */}
      <div style={{ marginTop: "20px", textAlign: "center", display: "flex", justifyContent: "center", gap: "10px" }}>
        <button
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
          style={{ padding: "8px 12px", cursor: page <= 1 ? "not-allowed" : "pointer" }}
        >
          Précédent
        </button>
        <span style={{ padding: "8px 12px" }}>
          Page {page} / {totalPages}
        </span>
        <button
          disabled={page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
          style={{ padding: "8px 12px", cursor: page >= totalPages ? "not-allowed" : "pointer" }}
          >
          Suivant
        </button>
      </div>
    </div>
    </div>
  );
}