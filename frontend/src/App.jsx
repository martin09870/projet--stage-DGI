import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import CandidatureFormulaire from "./pages/CandidatureFormulaire";
import Login from "./pages/login/Login";
import AllCandidature from "./pages/AllCandidature";
import CandidatureById from "./pages/CandidatureById";
import CreateGroupe from './pages/CreateGroupe';
import AllGroupe from './pages/AllGroupe';
import GroupeById from './pages/GroupeById';
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Header from "./pages/Header";
import Parametre from "./pages/Parametre";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import CreateAdmin from './pages/CreateAdmin';
import ChangePassword from "./pages/ChangePassword";
import ChangeDateGroupe from "./pages/ChangeDateGroupe";
import GuidesUtilisation from "./pages/GuidesUtilisation";
import RoleProtectedRoute from './route/RoleProtectedRoute';
import AllAdmin from "./pages/AllAdmin";
import ChangeLimiteGroupe from "./pages/ChangeLimiteGroupe";

function Home() {
  return (
    <div className="form-container">
          <Header />
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1> Application  de Gestion des Stagiaires</h1>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "30px" }}>
        <button onClick={() => window.location.href="/login"}>Administrateur</button>
        <button onClick={() => window.location.href="/candidature"}>Envoyer CV</button>
      </div>
    </div>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <Router>
      <ToastContainer
        position="top-center"
        autoClose={1500}
        theme="colored"
        newestOnTop
      />  
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/candidature" element={<CandidatureFormulaire />} />
        <Route path="/login" element={<Login />} />
        <Route path="/candidatures" element={<RoleProtectedRoute allowedRoles={["ADMIN", "SUPER_ADMIN"]}><AllCandidature /></RoleProtectedRoute>} />
        <Route path="/candidature/:id" element={<RoleProtectedRoute allowedRoles={["ADMIN", "SUPER_ADMIN"]}><CandidatureById /></RoleProtectedRoute>} />
        <Route path="/creategroupe" element={ <RoleProtectedRoute allowedRoles={["ADMIN", "SUPER_ADMIN"]}><CreateGroupe /></RoleProtectedRoute> }/>
        <Route path="/allgroupe" element={ <RoleProtectedRoute allowedRoles={["ADMIN", "SUPER_ADMIN"]}><AllGroupe /></RoleProtectedRoute> }/>
        <Route path="/groupebyid/:id" element={ <RoleProtectedRoute allowedRoles={["ADMIN", "SUPER_ADMIN"]}><GroupeById /></RoleProtectedRoute> }/>
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/parametre" element={ <RoleProtectedRoute allowedRoles={["ADMIN", "SUPER_ADMIN"]}><Parametre /></RoleProtectedRoute> }/>
        <Route path="create-admin" element={ <RoleProtectedRoute allowedRoles={["SUPER_ADMIN"]}><CreateAdmin /></RoleProtectedRoute> }/>
        <Route path="/change-password" element={<RoleProtectedRoute allowedRoles={["ADMIN", "SUPER_ADMIN"]}><ChangePassword /></RoleProtectedRoute>}/>
        <Route path="/changedategroupe/:id" element={<RoleProtectedRoute allowedRoles={["SUPER_ADMIN"]}><ChangeDateGroupe /></RoleProtectedRoute>}/>
        <Route path="/guidesutilisation" element={<RoleProtectedRoute allowedRoles={["ADMIN", "SUPER_ADMIN"]}><GuidesUtilisation/></RoleProtectedRoute> } />
        <Route path="/alladmin" element={ <RoleProtectedRoute allowedRoles={["SUPER_ADMIN"]}><AllAdmin/></RoleProtectedRoute>}/>
        <Route path="/changelimitegroupe/:id" element={ <RoleProtectedRoute allowedRoles={["SUPER_ADMIN"]}><ChangeLimiteGroupe/></RoleProtectedRoute>}/>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}