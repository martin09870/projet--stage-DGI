import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { resetPassword } from "../service/api";
import Header from "./Header";
import gsap from "gsap";

export default function ResetPassword() {
  const navigate = useNavigate();

  const inputRef = useRef(null);
  const eyeRef = useRef(null);

  const [show, setShow] = useState(false);
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  /* ================= FORCE PASSWORD ================= */
  const passwordStrength = () => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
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

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (strength < 2) {
      setMessage("Mot de passe trop faible");
      setLoading(false);
      return;
    }

    if (password !== confirm) {
      setMessage("Les mots de passe ne correspondent pas");
      setLoading(false);
      return;
    }

    try {
      const res = await resetPassword(otp, password, confirm);
      setMessage(res.message);

      if (res.forceLogout) {
        navigate("/login");
      }
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Erreur lors de la réinitialisation"
      );
    }

    setLoading(false);
  };

  return (
    <div className="form-container">
      <Header />

      <h2>Réinitialisation du mot de passe</h2>

      <form onSubmit={handleSubmit} autoComplete="off">
        <label>Code à 6 chiffres :</label>
        <input
          type="text"
          autoComplete="one-time-code"
          placeholder="Code de vérification (OTP)"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />

        {/* ===== PASSWORD AVEC OEIL ===== */}
        <div className="form-group">
          <label>Nouveau mot de passe :</label>

          <div className="password-wrapper">
            <input
              ref={inputRef}
              type={show ? "text" : "password"}
              placeholder="Nouveau mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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

        <label>Confirmer le nouveau mot de passe :</label>
        <input
          type="password"
          placeholder="Confirmer le mot de passe"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Validation..." : "Réinitialiser"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}