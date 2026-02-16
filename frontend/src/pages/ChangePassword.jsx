import React, { useState, useRef, useEffect } from "react";
import api from "../service/api";
import { toast } from "react-toastify";
import Header from "./Headers";
import Navbar from "../components/Navbar";
import gsap from "gsap";

export default function ChangePassword() {
  const [formData, setFormData] = useState({
    old_password: "",
    new_password: "",
    confirm_new_password: ""
  });

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const inputRef = useRef(null);
  const eyeRef = useRef(null);

  /* ================= FORCE PASSWORD ================= */
  const passwordStrength = () => {
    const pwd = formData.new_password;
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

    if (formData.new_password !== formData.confirm_new_password) {
      toast.error("La confirmation du mot de passe est incorrecte");
      return;
    }

    if (strength < 3) {
      toast.error("Mot de passe trop faible");
      return;
    }

    try {
      setLoading(true);

      await api.post("/changepassword", formData);

      toast.success("Mot de passe modifié avec succès");

      setFormData({
        old_password: "",
        new_password: "",
        confirm_new_password: ""
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Erreur lors du changement de mot de passe"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <Navbar />

      <div className="form-container">
        <h2>Changer le mot de passe</h2>

        <form onSubmit={handleSubmit} className="form">
          {/* ===== ANCIEN MOT DE PASSE ===== */}
          <input
            type="password"
            name="old_password"
            placeholder="Ancien mot de passe"
            value={formData.old_password}
            onChange={handleChange}
            required
          />

          {/* ===== NOUVEAU MOT DE PASSE ===== */}
          <div className="form-group">
            <label>Nouveau mot de passe</label>

            <div className="password-wrapper">
              <input
                ref={inputRef}
                type={show ? "text" : "password"}
                name="new_password"
                value={formData.new_password}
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

          {/* ===== CONFIRMATION ===== */}
          <input
            type="password"
            name="confirm_new_password"
            placeholder="Confirmer le nouveau mot de passe"
            value={formData.confirm_new_password}
            onChange={handleChange}
            required
          />

          {/* ===== SUBMIT ===== */}
          <button
            type="submit"
            disabled={loading || strength < 3}
          >
            {loading ? "Modification..." : "Changer le mot de passe"}
          </button>
        </form>
      </div>
    </>
  );
}