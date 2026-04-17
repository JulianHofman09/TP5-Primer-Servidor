
import express from "express";
import { obtenerHora, obtenerFechaCompleta } from "./src/time.js";

const app = express();
const PORT = 5000;

app.get("/", (req, res) => {
    res.send("Bienvenido al servicio de la hora");
});

app.get("/hora", (req, res) => {
    res.send(obtenerHora());
});

app.get("/fecha-completa", (req, res) => {
    res.send(obtenerFechaCompleta());
});


app.use((req, res) => {
    res.status(404).send(`
        <h1>Error 404 - Página no encontrada</h1>
        <img src="https://http.cat/404" alt="404 cat">
    `);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
