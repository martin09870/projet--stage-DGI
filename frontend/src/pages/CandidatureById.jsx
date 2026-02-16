import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Headers from "./Headers";
import {
  getCandidatureById,
  updateCandidatureStatut
} from "../service/api";

export default function CandidatureById() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [candidature, setCandidature] = useState(null);
  const [needCreateGroupe, setNeedCreateGroupe] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Protection + récupération des données
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchCandidature = async () => {
      try {
        const data = await getCandidatureById(id);
        setCandidature(data);
      } catch (error) {
        console.error(error);
        navigate("/login");
      }
    };

    fetchCandidature();
  }, [id, navigate]);

  // Changement de statut
  const handleStatut = async (statut) => {
    if (loading) return;
    try {
      setLoading(true);
      const res = await updateCandidatureStatut(id, statut);

      setCandidature((prev) => ({
        ...prev,
        statut,
        id_groupe: res.id_groupe || prev.id_groupe
      }));

      setNeedCreateGroupe(false);
      setErrorMessage("");
      //alert(res.message);
      /* if (res.emailSent === false){
        alert("le candidat a été accepté, mais l'email n'a pas pu etre envoyé." + 
          "veuillez le contacter manuellement"
        )
      } else { */
        alert(res.message);
    /*   } */

    } catch (error) {
      const message =
        error?.response?.data?.error ||
        "Erreur lors de la mise à jour du statut";

      //  Cas : création de groupe requise
      if (
        message.includes("créer un nouveau groupe") ||
        message.includes("Aucun groupe existant")
      ) {
        setNeedCreateGroupe(true);
        setErrorMessage(message);
      } else {
        alert(message);
      }
    } finally{ 
      setLoading(false);
     }
  };


  const downloadImage = (base64) => {
  const byteCharacters = atob(base64);
  const byteNumbers = new Array(byteCharacters.length);

  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }

  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type: "image/png" });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "CV.png";
  document.body.appendChild(a);
  a.click();

  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};


  if (!candidature) return <p>Chargement...</p>;

  return (
    <div>
      <Headers />

      <div className="details-container">

        {/* Infos principales */}
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          <div className="photo-detail">
            

                {candidature.photo ? (
                  <img
                  src={`data:image/png;base64,${candidature.photo}`}
                  alt="photo"
                  width="70"
                  height="70"
                  style={{  objectFit: "cover" }}
                  />
                ) : (
                  <div
                    style={{
                      width: "700px",
                      height: "700px",
                      borderRadius: "50%",
                      backgroundColor: "#ddd",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#888",
                      fontSize: "12px",
                    }}
                  >
                    Pas de photo
                  </div>
                )}
              </div>

          <div>
            <h2>{candidature.nom} {candidature.prenom}</h2>
            <p><span className="gras">Âge : </span>{candidature.age}</p>
            <p><span className="gras">Adresse : </span>{candidature.adresse_actuelle}</p>
            <p><span className="gras">Email : </span>{candidature.email}</p>
            <p><span className="gras">Téléphone : </span>{candidature.telephone}</p>

            <p><span className="gras">Statut : </span><span className={`
              statut ${
                candidature.statut === "accepté" 
                  ? "statut-accepter"
                  : candidature.statut === "refusé" 
                  ? "statut-refuser"
                  : "statut-attente"
              }
            `}>{candidature.statut}</span></p>

            {candidature.id_groupe && (
              <p><span className="gras">Groupe : </span>{candidature.nom_groupe}</p>
            )}

            <p><span className="gras">Niveau d’étude : </span>{candidature.niveau_etude}</p>
            <p><span className="gras">Filière : </span>{candidature.filiaire}</p>
            <p><span className="gras">Université : </span>{candidature.nom_universite}</p>
          </div>
        </div> 

        <div className="details-e-f">
        {/* Expériences */}
        <div className="details-section">
          <h3>Expériences professionnelles</h3>
          {candidature.experiences.map((exp, index) => (
            <details key={index}>
              <summary>{exp.titre_experience}</summary>
              <p>Entreprise : {exp.nom_entreprise}</p>
              <p>Durée : {exp.duree_experience} mois</p>
              <p>Détails : {exp.detail_experience}</p>
            </details>
          ))}
        </div>

        {/* Formations */}
        <div className="details-section">
          <h3>Formations professionnelles</h3>
          {candidature.formations.map((f, index) => (
            <details key={index}>
              <summary>{f.titre_pro}</summary>
              <p>Institut : {f.nom_institue_formation}</p>
              <p>Durée : {f.duree_pro}</p>
              <p>Détails : {f.detail_pro}</p>
            </details>
          ))}
        </div>
        
        </div>    
       
       
        {/* Boutons statut */}
        <div className="details-section" style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={() => handleStatut("accepté")}
            disabled={loading || candidature.statut === "accepté"}
          >
            {loading ? "traitement ...":
            "Accepter"}
          </button>

          <button
            onClick={() => handleStatut("refusé")}
            disabled={loading || candidature.statut === "refusé"}
          >
            {loading ? "traitement ...": "Refuser"}
          </button>
        </div>

        {/* ⚠️ Message + bouton création groupe */}
        {needCreateGroupe && (
          <div
            style={{
              marginTop: "20px",
              background: "#fff3cd",
              padding: "15px",
              borderRadius: "6px",
              border: "1px solid #ffeeba"
            }}
          >
            <p style={{ color: "#856404" }}>
              ⚠️ {errorMessage}
            </p>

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
          </div>
        )}

      </div>

      <div className="cvlm">

      <div className="cv">
        <button onClick={() => downloadImage(candidature.cv)}>
  Télécharger CV
</button><br />
        <img className="cv-lm" src={`data:image/png;base64,${candidature.cv}`}/>
      </div>
      <div className="cv">
        <button onClick={() => downloadImage(candidature.lettre_motivation)}>
  Télécharger lettre de motivation
</button><br />
        <img className="cv-lm" src={`data:image/png;base64,${candidature.lettre_motivation}`}/>
      </div>
      </div>

    </div>

    
  );
}