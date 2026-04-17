import express from "express";
import cors from "cors";
import { sumar, restar, multiplicar, dividir } from "./modules/matematica.js";
import { OMDBSearchByPage } from "./modules/omdb-wrapper.js";
import Alumno from "./models/alumno.js";

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// endpoint base
app.get("/", (req, res) => {
  res.status(200).send("Funcionando");
});

app.listen(port, () => {
  console.log(`Servidor en http://localhost:${port}`);
});

app.get("/saludar/:nombre", (req, res) => {
  const nombre = req.params.nombre;
  res.status(200).send(`Hola ${nombre}`);
});

app.get("/validarfecha/:ano/:mes/:dia", (req, res) => {
  const { ano, mes, dia } = req.params;

  const fecha = `${ano}-${mes}-${dia}`;
  const timestamp = Date.parse(fecha);

  if (isNaN(timestamp)) {
    return res.status(400).send("Fecha inválida");
  }

  return res.status(200).send("Fecha válida");
});

const alumnos = [];

alumnos.push(new Alumno("Juan", "123", 20));
alumnos.push(new Alumno("Ana", "456", 25));

app.get("/alumnos", (req, res) => {
  res.status(200).send(alumnos);
});

app.get("/alumnos/:dni", (req, res) => {
  const dni = req.params.dni;

  const alumno = alumnos.find(a => a.dni === dni);

  if (!alumno) {
    return res.status(404).send("No encontrado");
  }

  res.status(200).send(alumno);
});

app.post("/alumnos", (req, res) => {
  const { username, dni, edad } = req.body;

  const nuevo = new Alumno(username, dni, edad);
  alumnos.push(nuevo);

  res.status(201).send("Alumno creado");
});

app.delete("/alumnos", (req, res) => {
  const { dni } = req.body;

  const index = alumnos.findIndex(a => a.dni === dni);

  if (index < 0) {
    return res.status(404).send("No encontrado");
  }

  alumnos.splice(index, 1);

  res.status(200).send("Eliminado");
});

app.get("/matematica/sumar", (req, res) => {
  const n1 = parseInt(req.query.n1);
  const n2 = parseInt(req.query.n2);

  res.status(200).send(String(sumar(n1, n2)));
});

app.get("/matematica/restar", (req, res) => {
  const n1 = parseInt(req.query.n1);
  const n2 = parseInt(req.query.n2);

  res.status(200).send(String(restar(n1, n2)));
});

app.get("/matematica/multiplicar", (req, res) => {
  const n1 = parseInt(req.query.n1);
  const n2 = parseInt(req.query.n2);

  res.status(200).send(String(multiplicar(n1, n2)));
});

app.get("/matematica/dividir", (req, res) => {
  const n1 = parseInt(req.query.n1);
  const n2 = parseInt(req.query.n2);

  if (n2 === 0) {
    return res.status(400).send("No se puede dividir por 0");
  }

  res.status(200).send(String(dividir(n1, n2)));
});

app.get("/omdb/searchbypage", async (req, res) => {
  const { search, p } = req.query;

  try {
    const resultado = await OMDBSearchByPage(search, p);
    res.status(200).send(resultado);
  } catch (error) {
    res.status(500).send({
      respuesta: false,
      cantidadTotal: 0,
      datos: []
    });
  }
});

