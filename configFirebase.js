// firebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.1.3/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/9.1.3/firebase-database.js";

// Configuração do Firebase
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const configFirebase = {
  apiKey: "AIzaSyBl-cp7i8asvzVoAo5ypD-ZFZ4DW3-OYxM",
  authDomain: "temperatura-e-grafico-31-03.firebaseapp.com",
  databaseURL:
    "https://temperatura-e-grafico-31-03-default-rtdb.firebaseio.com",
  projectId: "temperatura-e-grafico-31-03",
  storageBucket: "temperatura-e-grafico-31-03.firebasestorage.app",
  messagingSenderId: "314508142740",
  appId: "1:314508142740:web:3dc6fbfb0d9deef5fdec81",
  measurementId: "G-XT1LEVR805",
};

// Inicialização do Firebase
const app = initializeApp(configFirebase);
const database = getDatabase(app);

// Exporta apenas o banco de dados
export { database };
