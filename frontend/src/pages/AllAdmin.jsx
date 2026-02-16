import React, { useEffect, useState } from "react";
/* import { useNavigate } from "react-router-dom"; */
import { getAllAdmins, deleteAdmin } from "../service/api";
import Headers from "./Headers";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";

export default function AllAdmin() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  /* const navigate = useNavigate(); */

  // Charger les admins
  const fetchAdmins = async () => {
    try {
      const res = await getAllAdmins();
      setAdmins(res.data);
    } catch (error) {
      toast.error("Erreur lors du chargement des administrateurs",error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  // Suppression admin
  const handleDelete = async (admin) => {
    const confirm = window.confirm(
      `Voulez-vous vraiment supprimer l'administrateur :\n\n${admin.nom_admin} ${admin.prenom_admin} ?`
    );

    if (!confirm) return;

    try {
      await deleteAdmin(admin.id_admin);
      toast.success("Administrateur supprimé avec succès");
      fetchAdmins(); // recharger la liste
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Erreur lors de la suppression"
      );
    }
  };

  if (loading) {
    return <p style={{ textAlign: "center" }}>Chargement...</p>;
  }

  return (
    <div >
      <Headers />
       <Navbar />


       <div className="form-container">
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Liste des administrateurs
        </h2>

        {admins.length === 0 ? (
          <p style={{ textAlign: "center" }}>Aucun administrateur trouvé</p>
        ) : (
          <div style={{ display: "grid", gap: "15px" }}>
            {admins.map((admin) => (
              <div
                key={admin.id_admin}
                onClick={() => handleDelete(admin)}
                style={{
                  border: "1px solid #ccc",
                  padding: "15px",
                  borderRadius: "8px",
                  cursor: admin.role === "SUPER_ADMIN" ? "not-allowed" : "pointer",
                  backgroundColor:
                    admin.role === "SUPER_ADMIN" ? "#f5f5f5" : "#fff",
                }}
              >
                <strong>
                  {admin.nom_admin} {admin.prenom_admin}
                </strong>
                <p>Email : {admin.email_admin}</p>
                <p>Téléphone : {admin.telephone_admin || "—"}</p>
                <p>
                  Rôle :{" "}
                  <span
                    style={{
                      fontWeight: "bold",
                      color:
                        admin.role === "SUPER_ADMIN" ? "red" : "green",
                    }}
                  >
                    {admin.role}
                  </span>
                </p>

                {admin.role === "SUPER_ADMIN" && (
                  <small style={{ color: "red" }}>
                    Suppression interdite
                  </small>
                )}
              </div>
            ))}
          </div>
        )}
        </div>
      </div>
  );
}