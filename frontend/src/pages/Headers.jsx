import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/images.png"; 

import ConfirmLogoutModal from './../components/ConfirmLogout';
import { useState } from 'react';

export default function Header() {
  const navigate = useNavigate();

  // Fonction pour revenir à la page précédente
  const handleBack = () => {
    navigate(-1);
  };

  // Fonction pour se déconnecter
  const [ showModal, setShowModal ] = useState(false);
    
  
    const logout = () => {
      localStorage.removeItem("token");
      navigate("/login")
    }
  
  return (
  <header className="headers">
    
      {/* Bouton retour */}
      <button onClick={handleBack} className="left-buttom">
        &#8592; {/* Flèche gauche */}
      </button>

            <div className="header-center">
              <img src={logo} alt="Logo DGI" className="header-logo" />
              <h1 className="header-title">DGI Madagascar</h1>
            </div>

      {/* Bouton déconnexion */}
      <button className="right-buttom" onClick={ () => setShowModal(true)} >
                Se déconnecter
              </button>
              {
                showModal && (
                  <ConfirmLogoutModal onCancel={()=>setShowModal(false)} onConfirm={logout}/>
                )
              }
  </header>
    
  );
}

