import React from "react";
import logo from "../assets/images.png"; // Assure-toi d'avoir logo.png dans assets

export default function Header() {
  return (
    <header className="header">
      <div className="header">
        <img src={logo} alt="Logo DGI" className="header" />
        <h1 className="header-title">DGI Madagascar</h1>
      </div>
    </header>
  );
}