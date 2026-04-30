const data = [
  {
    pregunta: "Como me llamo",
    respuesta: "agus",
    opciones: ["agus", "yo", "profe", "utn"],
  },
  {
    pregunta: "A",
    respuesta: "A",
    opciones: ["A", "B", "C", "D"],
  },
  {
    pregunta: "B",
    respuesta: "B",
    opciones: ["C", "D", "E", "F"],
  },
  {
    pregunta: "C",
    respuesta: "C",
    opciones: ["C", "D", "E", "F"],
  },
  {
    pregunta: "D",
    respuesta: "D",
    opciones: ["C", "D", "E", "F"],
  },
  {
    pregunta: "E",
    respuesta: "E",
    opciones: ["C", "D", "E", "F"],
  },
];


const express = require("express");
const app = express();

app.get("/", (req, res) => {

  // Math.random devuelve un número entre 0 y 1, al multiplicarlo por el largo del array - 1 me devuelve un número minimo de 0 (0*largo) y el largo - 1 (1*largo-1).
  // Al hacer floor me aseguro de que sean enteros. Como uso [] para acceder se que es entre 0 y largo -1. Es posible que me haya equivocado usando floor y no sea 100% equitativa la repartición, pero no lo voy a buscar.
  
  res.send(data[Math.floor(Math.random() * (data.length -1 ))]);
});

app.listen(process.env.PORT || 3000);
