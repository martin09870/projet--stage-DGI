import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        localStorage.clear();
        window.location.href = "/login";
      }

      if (error.response.status === 403) {
        window.location.href = "/";
      }
    }
    return Promise.reject(error);
  }
);


// ---------------- CANDIDATURE ----------------

export const addCandidate = (formData) =>
  api.post("/createcandidature", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  }).then(res => res.data);

export const getAllCandidatures = (filtres) =>
  api.post("/allcandidate", filtres).then(res => res.data);

export const getCandidatureById = (id) =>
  api.get(`/candidaturebyid/${id}`).then(res => res.data);

export const updateCandidatureStatut = (id_candidature, statut) =>
  api.post("/candidaturechangestatut", {
    id_candidature,
    statut,
  }).then(res => res.data);

// ---------------- AUTH ----------------

export const loginAdmin = (email_admin, password) =>
  api.post("/login", { email_admin, password }).then(res => res.data);

// ---------------- GROUPE ----------------

export const createGroupe = (nom_groupe, date_debut_stage) =>
  api.post("/creategroupe", {
    nom_groupe,
    date_debut_stage,
  }).then(res => res.data);
  
export const getAllGroupes = async () => {
  try {
    const res = await api.get("/allgroupe");
    return res.data;
  } catch (err) {
    throw err.response?.data || err.message;
  }
};

export const getGroupeById = async (idGroupe) => {
  try {
    const response = await api.get(`/groupebyid/${idGroupe}`);
    return response.data;
  } catch (error) {
    console.error("Erreur getGroupeById:", error);
    throw error;
  }
};

// -------- PASSWORD RESET --------

export const forgotPassword = (email_admin) =>
  api.post("/forgotpassword", { email_admin })
     .then(res => res.data);

export const resetPassword = (
  otp_code,
  new_password,
  confirm_new_password
) =>
  api.post("/resetpassword", {
    otp_code,
    new_password,
    confirm_new_password
  }).then(res => res.data);

  // -------- VERIFY ACCESS (OTP LOGIN) --------
export const verifyAccess = (token, otp_code) =>
  api.post("/verifyaccess", {
    token,
    otp_code
  }).then(res => res.data);


  // -------- ADMIN --------

export const createAdmin = (adminData) =>
  api.post("/createadmin", adminData)
     .then(res => res.data);


// -------- CHANGE PASSWORD (ADMIN CONNECTÉ) --------

export const changePassword = (
  old_password,
  new_password,
  confirm_new_password
) =>
  api.post("/changepassword", {
    old_password,
    new_password,
    confirm_new_password,
  }).then(res => res.data);


  // ---------------- CHANGE GROUPE DATE ----------------

export const changeDateGroupe = (id_groupe, date_debut_stage) =>
  api.post("/changedategroupe", {
    id_groupe,
    date_debut_stage,
  }).then(res => res.data);


// -------- EXPORT GROUPE --------

// Export Excel
export const exportCandidatsByGroupeExcel = (id_groupe) =>
  api.post(
    "/exportercandidatbygroupeexel",
    { id_groupe },
    { responseType: "blob" }
  );

// Export PDF
export const exportCandidatsByGroupePDF = (id_groupe) =>
  api.post(
    "/exportercandidatbygroupepdf",
    { id_groupe },
    { responseType: "blob" }
  );


// -------- EXPORT candidature --------


// Export Excel
export const exportAllCandidatsExcel = (filtres) =>
  api.post(
    "/exportallcandidatsexcel",
    filtres,
    { responseType: "blob" }
  ).then(res =>res.data);

// Export PDF
export const exportAllCandidatsPDF = (filtres) =>
  api.post(
    "/exportallcandidatspdf",
    filtres,
    { responseType: "blob" }
  ).then(res =>res.data);

// -------- ADMIN --------

// Récupérer tous les admins
export const getAllAdmins = () =>
  api.get("/alladmin").then(res => res.data);

// Supprimer un admin
export const deleteAdmin = (id) =>
  api.delete(`/deleteadmin/${id}`).then(res => res.data);



// ---------------- CHANGE GROUPE LIMITE ----------------

export const changeLimiteGroupe = (id_groupe, limite) =>
  api.put("/changelimitegroupe", {
    id_groupe,
    limite,
  }).then(res => res.data);





export default api;