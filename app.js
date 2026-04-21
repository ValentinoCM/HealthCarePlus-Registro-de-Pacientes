const express = require("express");
const path = require("path");

const app = express();
const PORT = 3002;

// Archivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// Rutas
const pacientesRoutes = require("./routes/pacientes");
app.use("/", pacientesRoutes);

// Servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
