import React, { useState, useRef } from "react";
import api from "../service/api";
import Header from "./Header";

export default function CandidatureFormulaire() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    age: "",
    adresse: "",
    telephone: "",
    email: "",
    niveauEtude: "",
    filiaire: "",
    universite: "",
    photo: null,
    cv: null,
    lettre: null,
    experiences: [],
    formations: [],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const messageRef = useRef(null);

  // -----------------------------
  // INPUT TEXT / SELECT
  // -----------------------------
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // -----------------------------
  // FICHIERS (photo, cv, lettre)
  // -----------------------------
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    const name = e.target.name;

    if (!file) return;

    const allowedImages = ["image/png", "image/jpeg", "image/jpg"];

    if (!allowedImages.includes(file.type)) {
      setMessage("Le fichier doit être une image (PNG, JPG, JPEG).");
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      setMessage("L’image ne doit pas dépasser 3 Mo.");
      return;
    }

    setFormData({ ...formData, [name]: file });
  };

  // -----------------------------
  // EXPERIENCES
  // -----------------------------
  const addExperience = () => {
    setFormData({
      ...formData,
      experiences: [...formData.experiences, { titre: "", entreprise: "", duree: "", detail: "" }],
    });
  };

  const updateExperience = (index, field, value) => {
    const newExps = [...formData.experiences];
    newExps[index][field] = value;
    setFormData({ ...formData, experiences: newExps });
  };

  const removeExperience = (index) => {
    const newExps = formData.experiences.filter((_, i) => i !== index);
    setFormData({ ...formData, experiences: newExps });
  };

  // -----------------------------
  // FORMATIONS
  // -----------------------------
  const addFormation = () => {
    setFormData({
      ...formData,
      formations: [...formData.formations, { diplome: "", etablissement: "", duree: "", detail: "" }],
    });
  };

  const updateFormation = (index, field, value) => {
    const list = [...formData.formations];
    list[index][field] = value;
    setFormData({ ...formData, formations: list });
  };

  const removeFormation = (index) => {
    const list = formData.formations.filter((_, i) => i !== index);
    setFormData({ ...formData, formations: list });
  };

  // -----------------------------
  // VALIDATION
  // -----------------------------
  const validate = () => {
    if (!formData.nom || !formData.prenom) return "Nom et prénom obligatoires.";
    if (!formData.email.includes("@")) return "Email invalide.";
    if (!formData.photo) return "La photo est obligatoire.";
    if (!formData.cv) return "Le CV est obligatoire (image).";
    if (!formData.lettre) return "La lettre est obligatoire (image).";
    return null;
  };

  // -----------------------------
  // ENVOI DU FORMULAIRE
  // -----------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const error = validate();
    if (error) {
      setMessage(error);
      return;
    }

    setIsSubmitting(true);

    try {
      const dataToSend = new FormData();
      Object.keys(formData).forEach((key) => {
        if (key === "experiences" || key === "formations") {
          dataToSend.append(key, JSON.stringify(formData[key]));
        } else {
          dataToSend.append(key, formData[key]);
        }
      });

      await api.post("/createcandidature", dataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage("🎉 Candidature envoyée avec succès !");
      messageRef.current?.focus();

      setFormData({
        nom: "",
        prenom: "",
        age: "",
        adresse: "",
        telephone: "",
        email: "",
        niveauEtude: "",
        filiaire: "",
        universite: "",
        photo: null,
        cv: null,
        lettre: null,
        experiences: [],
        formations: [],
      });
    } catch (err) {
      setMessage("❌ Erreur lors de l’envoi: ",err);
    }

    setIsSubmitting(false);
  };

  return (
    <div className="form-container">
            <Header />
      <h2>Formulaire de candidature</h2>

      {message && (
        <p
          tabIndex={0}
          ref={messageRef}
          style={{ color: message.includes("🎉") ? "green" : "red", fontWeight: "bold" }}
          aria-live="polite"
        >
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        {/* Infos perso */}
        <label>Nom :</label>
        <input name="nom" value={formData.nom} onChange={handleChange} required />

        <label>Prénom :</label>
        <input name="prenom" value={formData.prenom} onChange={handleChange} required />

        <label>Âge :</label>
        <input name="age" value={formData.age} onChange={handleChange} type="number" />

        <label>Adresse :</label>
        <input name="adresse" value={formData.adresse} onChange={handleChange} />

        <label>Téléphone :</label>
        <input name="telephone" value={formData.telephone} onChange={handleChange} />

        <label>Email :</label>
        <input name="email" value={formData.email} onChange={handleChange} type="email" required />

        <label>Niveau d’étude actuelle  :</label>
        <select name="niveauEtude" value={formData.niveauEtude} onChange={handleChange}>
          <option value="L1">L1</option>
          <option value="L2">L2</option>
          <option value="L3">L3</option>
          <option value="M1">M1</option>
          <option value="M2">M2</option>
          <option value="L1">Bacc seulement</option>
        </select>

        <label>Filière :</label>
        <input name="filiaire" value={formData.filiaire} onChange={handleChange} />

        <label>Université :</label>
        <input name="universite" value={formData.universite} onChange={handleChange} />

        {/* Fichiers images */}
        <label>Photo :</label>
        <input name="photo" onChange={handleFileChange} type="file" accept="image/*" />

        <label>CV (image) :</label>
        <input name="cv" onChange={handleFileChange} type="file" accept="image/*" />

        <label>Lettre de motivation (image) :</label>
        <input name="lettre" onChange={handleFileChange} type="file" accept="image/*" />

        {/* Experiences */}
        <h3>Expériences professionnelles</h3>
        {formData.experiences.map((exp, index) => (
          <div key={index} className="experience-block">
            <div className="poste">
              <input
                className="poste"
                placeholder="Titre du poste"
                value={exp.titre}
                onChange={(e) => updateExperience(index, "titre", e.target.value)}
                />
            </div>
            <div>
              <input
                className="etablissement"
                placeholder="Entreprise"
                value={exp.entreprise}
                onChange={(e) => updateExperience(index, "entreprise", e.target.value)}
                />
            </div>
            <div>
              <input
                className="durer"
                placeholder="Durée en mois"
                type="number"
                value={exp.duree}
                onChange={(e) => updateExperience(index, "duree", e.target.value)}
                />
            </div>
            <div>
              <input
                className="detail"
                placeholder="Détails"
                value={exp.detail}
                onChange={(e) => updateExperience(index, "detail", e.target.value)}
                />
            </div>
            <button className="button-supprimer" type="button" onClick={() => removeExperience(index)}>
              Supprimer
            </button>
          </div>
        ))}
        <button type="button" onClick={addExperience}>+ Ajouter une expérience</button>

        {/* Formations */}
        <h3>Formations</h3>
        {formData.formations.map((f, index) => (
          <div key={index} className="formation-block">
            <div className="diplome">
              <input 
              className="diplome"
              placeholder="Diplôme"
              value={f.diplome}
              onChange={(e) => updateFormation(index, "diplome", e.target.value)}
              />
            </div>
            <div className="etablissement">
              <input
                className="etablissement"
                placeholder="Établissement"
                value={f.etablissement}
                onChange={(e) => updateFormation(index, "etablissement", e.target.value)}
              />
            </div>
            <div className="durer">
              <input
                className="durer"
                placeholder="Durée en mois"
                type="number"
                value={f.duree}
                onChange={(e) => updateFormation(index, "duree", e.target.value)}
              />
            </div> 
            <div className="detail">
              <input
                className="detail"
                placeholder="Détails"
                value={f.detail}
                onChange={(e) => updateFormation(index, "detail", e.target.value)}
              />
            </div>
            <button className="button-supprimer" type="button" onClick={() => removeFormation(index)}>
              Supprimer
            </button>
          </div>
        ))}
        <button type="button" onClick={addFormation}>+ Ajouter une formation</button>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Envoi..." : "Envoyer la candidature"}
        </button>
      </form>
    </div>
  );
}