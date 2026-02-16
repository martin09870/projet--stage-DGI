import React, { useState, useRef, useEffect } from "react";
import { createAdmin } from "../service/api";
import { toast } from "react-toastify";
import Header from "./Headers";
import Navbar from "../components/Navbar";
import gsap from "gsap";

export default function CreateAdmin() {
  const [formData, setFormData] = useState({
    nom_admin: "",
    prenom_admin: "",
    email_admin: "",
    telephone_admin: "",
    role_admin: "",
    password: "",
    confirm_password: ""
  });

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const inputRef = useRef(null);
  const eyeRef = useRef(null);

  /* ================= FORCE PASSWORD ================= */
  const passwordStrength = () => {
    const pwd = formData.password;
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    return score;
  };

  const strength = passwordStrength();

  /* ================= OEIL QUI SUIT ================= */
  useEffect(() => {
    const moveEye = (e) => {
      if (!eyeRef.current || !show) return;

      const rect = eyeRef.current.getBoundingClientRect();
      const x = gsap.utils.clamp(-6, 6, (e.clientX - rect.x) / 20);
      const y = gsap.utils.clamp(-6, 6, (e.clientY - rect.y) / 20);

      gsap.to(eyeRef.current, { x, y, duration: 0.2 });
    };

    window.addEventListener("mousemove", moveEye);
    return () => window.removeEventListener("mousemove", moveEye);
  }, [show]);

  /* ================= TOGGLE PASSWORD ================= */
  const togglePassword = () => {
    setShow((prev) => !prev);

    gsap.to(eyeRef.current, {
      scaleY: show ? 0.15 : 1,
      transformOrigin: "center",
      duration: 0.25
    });
  };

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirm_password) {
      toast.error("Les mots de passe ne correspondent pas");
      return;
    }

    if (strength < 2) {
      toast.error("Mot de passe trop faible");
      return;
    }

    try {
      setLoading(true);
      const res = await createAdmin(formData);

      toast.success(res.message || "Administrateur créé avec succès");

      setFormData({
        nom_admin: "",
        prenom_admin: "",
        email_admin: "",
        telephone_admin: "",
        role_admin: "",
        password: "",
        confirm_password: ""
      });
    } catch (error) {
      toast.error(error.message || "Erreur lors de la création");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <Navbar />

      <div className="form-container">
        <h2>Créer un administrateur</h2>

        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            name="nom_admin"
            placeholder="Nom"
            value={formData.nom_admin}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="prenom_admin"
            placeholder="Prénom"
            value={formData.prenom_admin}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email_admin"
            placeholder="Email"
            value={formData.email_admin}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="telephone_admin"
            placeholder="Téléphone (optionnel)"
            value={formData.telephone_admin}
            onChange={handleChange}
          />

          <label>Role  :</label>
        <select name="role_admin" value={formData.role_admin} onChange={handleChange} required>
          <option value="" disabled>-- Sélectiionner un role --</option>
          <option value="ADMIN">Administrateur</option>
          <option value="SUPER_ADMIN">Super Administrateur</option>
        </select>

          {/* ===== PASSWORD AVEC OEIL ===== */}
          <div className="form-group">
            <label>Mot de passe</label>

            <div className="password-wrapper">
              <input
                ref={inputRef}
                type={show ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className="eye-btn"
                onClick={togglePassword}
              >
                <svg viewBox="0 0 24 24">
                  <ellipse
                    cx="12"
                    cy="12"
                    rx="9"
                    ry="6"
                    fill="none"
                    stroke="currentColor"
                  />
                  <circle
                    ref={eyeRef}
                    cx="12"
                    cy="12"
                    r="2.5"
                    fill="currentColor"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* ===== JAUGE ===== */}
          <div className="strength-bar">
            <div className={`strength-fill s-${strength}`} />
          </div>

          <p className="strength-text">
            {strength <= 1 && "Mot de passe faible"}
            {strength === 2 && "Mot de passe moyen"}
            {strength >= 3 && "Mot de passe fort"}
          </p>

          {/* ===== CONFIRM ===== */}
          <input
            type="password"
            name="confirm_password"
            placeholder="Confirmer le mot de passe"
            value={formData.confirm_password}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Création..." : "Créer l'administrateur"}
          </button>
        </form>
      </div>
    </>
  );
}