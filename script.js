import { database } from "./configFirebase.js";
import {
  ref,
  push,
  onValue,
  remove,
  update,
} from "https://www.gstatic.com/firebasejs/9.1.3/firebase-database.js";

function salvarTemperatura(t1, t2) {
  push(ref(database, "temperaturas"), {
    valor1: t1,
    valor2: t2,
    data: new Date().toLocaleTimeString(),
  });
}

const ctx = document.getElementById("grafico").getContext("2d");

const grafico = new Chart(ctx, {
  type: "line",
  data: {
    labels: [],
    datasets: [
      {
        label: "Temperatura 1",
        data: [],
        borderColor: "red",
      },
      {
        label: "Temperatura 2",
        data: [],
        borderColor: "blue",
      },
    ],
  },
});

setInterval(() => {
  const t1 = (Math.random() * 100).toFixed(2);
  const t2 = (Math.random() * 100).toFixed(2);

  document.getElementById("Temperatura1").innerText =
    "Temperatura 1: " + t1 + " °C";

  document.getElementById("Temperatura2").innerText =
    "Temperatura 2: " + t2 + " °C";

  salvarTemperatura(t1, t2);
}, 5000);

function escutarDados() {
  const referencia = ref(database, "temperaturas");

  onValue(referencia, (snapshot) => {
    if (snapshot.exists()) {
      const dados = snapshot.val();

      grafico.data.labels = [];
      grafico.data.datasets[0].data = [];
      grafico.data.datasets[1].data = [];

      Object.values(dados).forEach((item) => {
        grafico.data.labels.push(item.data);
        grafico.data.datasets[0].data.push(item.valor1);
        grafico.data.datasets[1].data.push(item.valor2);
      });

      grafico.update();
    }
  });
}

function limparBanco() {
  remove(ref(database, "temperaturas"));
}

window.limparBanco = limparBanco;

escutarDados();
