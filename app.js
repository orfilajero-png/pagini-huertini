import { initializeApp }
  from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import { getDatabase, ref, onValue }
  from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDmN4qBz3Aw5x7GO0Z-jB_viG6esOtbFVI",
  authDomain: "huertili-datini.firebaseapp.com",
  databaseURL: "https://huertili-datini-default-rtdb.firebaseio.com",
  projectId: "huertili-datini",
  storageBucket: "huertili-datini.firebasestorage.app",
  messagingSenderId: "675544360936",
  appId: "1:675544360936:web:e50313a4113bf99980265d"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const datosRef = ref(db, "datos");

onValue(datosRef, (snapshot) => {
    const data = snapshot.val();

    document.getElementById("humedadAire").textContent = data.humedadAire;
    document.getElementById("humedadSuelo").textContent = data.humedadSuelo;
    document.getElementById("temperatura").textContent = data.temperatura;

    animar("humedadAire");
    animar("humedadSuelo");
    animar("temperatura");
});

function animar(id) {
    const elemento = document.getElementById(id);

    elemento.style.transition = "0s";
    elemento.style.background = "yellow";

    setTimeout(() => {
        elemento.style.transition = "0.8s";
        elemento.style.background = "transparent";
    }, 80);
}