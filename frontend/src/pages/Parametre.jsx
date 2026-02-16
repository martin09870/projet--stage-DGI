import Navbar from '../components/Navbar';
import Headers from "./Headers";
import { useNavigate } from "react-router-dom";
import ConfirmLogoutModal from './../components/ConfirmLogout';
import { useState } from 'react';


export default function Parametre() {

  const role = localStorage.getItem("role");
  const isSuperAdmin = role === "SUPER_ADMIN";
  const [ showModal, setShowModal ] = useState(false);
  const navigate = useNavigate();
  const [ open, setOPen ] = useState({
    account: false,
    groupe: false
  });
  const toggle = (key) => {
    setOPen(prev => ( {
      ...prev,
      [key]: !prev[key]
    } ));
  };
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login")
  }

  return (
    <div>

      <Headers /> 

      <Navbar />

      <div className="form-container">

        <h1 className="title">   <span>⚙</span><span >Paramètres</span></h1>

        <p style={{ textAlign: "center", margin: "20px"}}>Configuration du compte</p>


        <div className='container-param'>
          
          <button className='param' onClick={() => toggle("account")}>
            <span className={`triangle ${open.account ? "open" : ""}`}>▶</span>
             <span className='lettre'>espace compte </span> 
          </button>
          {/* SOUS-BOUTONS */}
          {open.account && (
            <div className="sub-param"> 

              <button
                className="param sub"
                onClick={() => navigate("/change-password")}
              >
                🔒 Changer de mot de passe
              </button>

              <div className="param-wrapper">
                <button
                  className="param"
                  disabled={!isSuperAdmin}
                  onClick={() => {
                    if (isSuperAdmin) navigate("/create-admin");
                  }}
                >
                  🖌 Créer un nouveau compte
                  {!isSuperAdmin && (
                    <div className="restricted-hint">
                      🔒 Réservé au SUPER_ADMIN
                    </div>
                  )}
                </button>
              </div>

              <div className="param-wrapper">
                <button 
                  className="param"
                  disabled={!isSuperAdmin}
                  onClick={() => {
                    if (isSuperAdmin) navigate("/alladmin");
                  }}
                >
                  🗑 Supprimer un compte administrateur
                   {!isSuperAdmin && (
                    <div className="restricted-hint">
                      🔒 Réservé au SUPER_ADMIN
                    </div>
                  )}
                </button>
              </div>
             
            </div>
          )}


          <button className='param' onClick={() => toggle("groupe")}>
            <span className={`triangle ${open.groupe ? "open" : ""}`}>▶</span> 
            <span className='lettre'>paramètre du groupe</span> 
          </button>
          {open.groupe && (
            <div className="sub-param">
              <button
                className="param sub"
                onClick={() => navigate("/creategroupe")}
              >
                ➕ Créer un nouveau groupe
              </button>

              <button
                className="param sub"
                onClick={() => { navigate(`/allgroupe`)}}
              >
                👀 Voir tous les groupes
              </button>
            </div>
          )}
          
              
         <button className='param' onClick={ () => navigate("/guidesutilisation")} >
              <span>📖</span>
              <span className='lettre'> Guide d'utilisation</span>
              
            </button >  
          
         
          <button className='param' onClick={ () => setShowModal(true)} >
            <span></span>
            <span className='lettre'>Se déconnecter</span> 
          </button >
          {
              showModal && (
                <ConfirmLogoutModal onCancel={()=>setShowModal(false)} onConfirm={logout}/>
              )
            }
         
        </div>
    </div>
    </div>
  );
}