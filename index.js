const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

let usuarios = [{ id: 1, usuario: "admin", password: "1234" }];

// =========================
// GET de esta forma obtengo  todos los usuarios
// ============================
app.get("/usuarios", (req, res) => {
  res.json(usuarios);
});

// ============================
// POST - asi Creo uun nuevo usuario
// ==========================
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
// PUT - Edito los usuario
// ===================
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
// DELETE - Elimino los usuario
// =========================
app.delete("/usuarios/:id", (req, res) => {
  const id = parseInt(req.params.id);
  usuarios = usuarios.filter((u) => u.id !== id);

  res.json({ mensaje: "Usuario eliminado" });
});

// ==========================
// para iniciar servidor
// ============================
app.listen(port, "0.0.0.0", () => {
  console.log(`Servidor ejecutándose en http://192.168.12.6:${port}`);
});
