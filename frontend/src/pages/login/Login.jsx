import React, { useState, useEffect, useRef } from "react";
import api from "../../service/api";
import { useNavigate, Link } from "react-router-dom";
import Header from "../Header";
import gsap from "gsap";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const inputRef = useRef(null);
  const eyeRef = useRef(null);

  const navigate = useNavigate();

  const proxyRef = useRef("");
  const scrambling = useRef(false);

  const CHARS =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%";






/* 
const passwordStrength = () => {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
};

const strength = passwordStrength(); */




  const scrambleText = () => {
    if (scrambling.current) return;
    scrambling.current = true;

    const real = password;
    let iteration = 0;

    const interval = setInterval(() => {
      proxyRef.current = real
        .split("")
        .map((char, i) =>
          i < iteration
            ? "•"
            : CHARS[Math.floor(Math.random() * CHARS.length)]
        )
        .join("");

      inputRef.current.value = proxyRef.current;
      iteration++;

      if (iteration > real.length) {
        clearInterval(interval);
        inputRef.current.value = real;
        scrambling.current = false;
      }
    }, 30);
  };





  /* ================== ŒIL QUI SUIT ================== */
  useEffect(() => {
    const moveEye = (e) => {
      if (!eyeRef.current) return;

      const rect = eyeRef.current.getBoundingClientRect();
      const x = gsap.utils.clamp(-8, 8, (e.clientX - rect.x) / 20);
      const y = gsap.utils.clamp(-8, 8, (e.clientY - rect.y) / 20);

      gsap.to(eyeRef.current, {
        x,
        y,
        duration: 0.2
      });
    };

    window.addEventListener("mousemove", moveEye);
    return () => window.removeEventListener("mousemove", moveEye);
  }, []);

  /* ================== TOGGLE PASSWORD ================== */
  const togglePassword = () => {
    setShow(!show);

    gsap.fromTo(
      eyeRef.current,
      { scaleY: 0.2 },
      { scaleY: 1, duration: 0.2 }
    );
    scrambleText();
  };

  /* ================== LOGIN ================== */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await api.post("/login", {
        email_admin: email,
        password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      /* const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem("token", res.data.token); */
      navigate("/candidatures");
    } catch {
      setError("Email ou mot de passe incorrect");
    }

    setLoading(false);
  };

  return (
    <div className="form-container">
      <Header />

      <p className="title">Connexion administrateur</p>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email administrateur"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="form-group">
          <label>Mot de passe</label>
          <div className="password-wrapper">

          <input
            ref={inputRef}
            type={show ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="button" className="eye-btn" onClick={togglePassword}>
            <svg viewBox="0 0 24 24">
              <ellipse cx="12" cy="12" rx="9" ry="6" fill="none" stroke="currentColor" />
              <circle ref={eyeRef} cx="12" cy="12" r="2.5" fill="currentColor" />
            </svg>
          </button>
          </div>
        </div>
        {/* <div className="strength-bar">
          <div
            className={`strength-fill s-${strength}`}
          />
        </div>

        <p className="strength-text">
          {strength <= 1 && "Mot de passe faible"}
          {strength === 2 && "Mot de passe moyen"}
          {strength >= 3 && "Mot de passe fort"}
        </p>
 */}


        <label className="remember">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          Se souvenir de moi
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Connexion..." : "Se connecter"}
        </button>
      </form>

      <Link className="forgot" to="/forgot-password">
        Mot de passe oublié ?
      </Link>

      {error && <p className="error">{error}</p>}
    </div>
  );
}

