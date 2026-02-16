// pages/ForgotPassword.jsx
import React, { useState } from "react";
import { forgotPassword } from "../service/api";
import { useNavigate } from "react-router-dom";
import Header from "./Header";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await forgotPassword(email);

     
      navigate(`/reset-password`);
    } catch (err) {
      setError(
        err.response?.data?.message || "Erreur lors de la demande"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <Header />
      <h2>Mot de passe oublié</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email administrateur"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Envoi..." : "Envoyer le code"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}
    </div>
  );
}