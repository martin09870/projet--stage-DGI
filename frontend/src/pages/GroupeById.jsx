import React, { useEffect, useState } from "react";
import { Await, useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { getGroupeById, exportCandidatsByGroupeExcel, exportCandidatsByGroupePDF } from "../service/api";
import Headers from "./Headers";
import logo from "../assets/parametre.png";
import Navbar from "../components/Navbar";

export default function GroupeById() {
  const { id } = useParams(); // récupère l'id du groupe depuis l'URL
  const [etudiants, setEtudiants] = useState([]);
  const [groupe, setGroupe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const role = localStorage.getItem("role");
  const isSuperAdmin = role === "SUPER_ADMIN";
  

 

  // Format date FR
  function formatDateUTC(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  }

  useEffect(() => {
    const fetchGroupe = async () => {
      setLoading(true);
      try {
        const data = await getGroupeById(id);
        setGroupe({
          nom_groupe: data.nom_groupe,
          date_debut_stage: data.date_debut_stage,
        });
        setEtudiants(data.etudiants || []);
      } catch (err) {
        console.error("Erreur fetchGroupe:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchGroupe();
  }, [id]);

  // ----------- Redirection vers la page de détails -----------
  const navigate = useNavigate();
  const goToDetails = (id_candidature) => {
    navigate(`/candidature/${id_candidature}`);
  };


  const handleExportExcel = async () => {
  try {
    const response = await exportCandidatsByGroupeExcel(id);

    const url = window.URL.createObjectURL(
      new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      })
    );

    const link = document.createElement("a");
    link.href = url;
    link.download = `candidats_groupe_${id}.xlsx`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch (error) {
    console.error("Erreur export Excel :", error);
  }
};

const handleExportPDF = async () => {
  try {
    const response = await exportCandidatsByGroupePDF(id);

    const url = window.URL.createObjectURL(
      new Blob([response.data], { type: "application/pdf" })
    );

    const link = document.createElement("a");
    link.href = url;
    link.download = `candidats_groupe_${id}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch (error) {
    console.error("Erreur export PDF :", error);
  }
};

  return (
    <div>
      <Headers />
      <Navbar/>
      
      <div className="alldiv">
        <h2 className="titrec">
          {groupe ? `Groupe : ${groupe.nom_groupe}` : "Groupe"}
        </h2>
        <div className="sous-titre">

          <div className="sous-titre1">
            <p>Date du début de stage : {groupe && formatDateUTC(groupe.date_debut_stage)}</p>
          </div>

          <div className="sous-titre2">
            <div style={{ position: "relative" }}>
             <button onClick={() => setOpen(prev => !prev)}><p className="par">Paramètre   </p><img src={logo} alt="Logo parametre" className="header-logo" /></button>
              {open && (
              <div className="menu">
                {/* ===== CHANGER DATE GROUPE ===== */}
                <div className="param-wrapper">
                  <button
                    className="param"
                    disabled={!isSuperAdmin}
                    onClick={() => {
                      if (isSuperAdmin) {
                        setOpen(false);
                        navigate(`/changedategroupe/${id}`);
                      }
                    }}
                  >
                    Modifier la date de début
                    {!isSuperAdmin && (
                      <div className="restricted-hint">
                        🔒 Réservé au SUPER_ADMIN
                      </div>
                    )}
                  </button>
                </div>

                {/* ===== CHANGER LIMITE GROUPE ===== */}
                <div className="param-wrapper">
                  <button
                    className="param"
                    disabled={!isSuperAdmin}
                    onClick={() => {
                      if (isSuperAdmin) {
                        setOpen(false);
                        navigate(`/changelimitegroupe/${id}`);
                      }
                    }}
                  >
                     Modifier la limite du groupe
                    {!isSuperAdmin && (
                      <div className="restricted-hint">
                        🔒 Réservé au SUPER_ADMIN
                      </div>
                    )}
                  </button>
                </div>
                {/* <button onClick={() => {setOpen(false); navigate(`/changedategroupe/${id}`)}}>Modifier la date de début</button>
                <button onClick={() => { setOpen(false); navigate(`/changelimitegroupe/${id}`); }}>Modifier la limite du groupe</button> */}
                <div className="param-wrapper">
                 <button className="param" onClick={  ()=> {setOpen(false); handleExportExcel();}}>Télécharger en excel</button>
                </div>
                <div className="param-wrapper">
                  <button className="param" onClick={() => {setOpen(false);  handleExportPDF()}}>Télécharger en PDF</button>
                </div>
              </div>
              )}
            </div>
          
          </div>


        </div>
        {loading ? (
          <p style={{ textAlign: "center" }}>Chargement...</p>
        ) : etudiants.length === 0 ? (
          <p style={{ textAlign: "center" }}>Aucun étudiant trouvé</p>
        ) : (
              <table className="tableau-candidat">
            <tr>
              
              <th>nom</th>
              <th>prénom</th>
              <th className="niveau">niveau</th>
              <th>université</th>
              <th>Filiaire</th>
              
            </tr>
             {etudiants.map((c) => (
                <tr key={c.id_candidature} onClick={() => goToDetails(c.id_candidature)}>
                 
                  <td className="nom">{c.nom}</td>
                  <td className="nom">{c.prenom}</td>
                  <td className="niveau">{c.niveau_etude}</td>
                  <td className="universite">{c.nom_universite}</td>
                  <td className="filiaire" >{c.filiaire}</td>
                </tr>
          ))}

          </table>
        
        )}
      </div>
    </div>
  );
}