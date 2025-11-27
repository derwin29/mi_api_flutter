const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// ----------------------
let usuarios = [{ id: 1, usuario: "admin", password: "1234" }];

// =========================
app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

// =========================
app.get("/usuarios", (req, res) => {
  res.json(usuarios);
});

// ============================
app.post("/usuarios", (req, res) => {
  const nuevoUsuario = {
    id: usuarios.length + 1,
    usuario: req.body.usuario,
    password: req.body.password,
  };

  usuarios.push(nuevoUsuario);
  res.status(201).json(nuevoUsuario);
});

// =====================
app.put("/usuarios/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const user = usuarios.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ error: "Usuario no encontrado" });
  }

  user.usuario = req.body.usuario ?? user.usuario;
  user.password = req.body.password ?? user.password;

  res.json(user);
});

// ===========================
app.delete("/usuarios/:id", (req, res) => {
  const id = parseInt(req.params.id);
  usuarios = usuarios.filter((u) => u.id !== id);

  res.json({ mensaje: "Usuario eliminado" });
});

// ==========================
app.listen(port, "0.0.0.0", () => {
  console.log(`Servidor iniciando en el puerto: ${port}`);
});
