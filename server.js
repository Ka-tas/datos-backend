import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 Conexión MongoDB Atlas
mongoose.connect(
  "mongodb+srv://baruckratoss2_db_user:unsaactutorias@cluster0.schug7e.mongodb.net/?appName=Cluster0",
  { useNewUrlParser: true, useUnifiedTopology: true }
)
.then(() => console.log("✅ Conectado a MongoDB"))
.catch(err => console.log(err));

// 📄 Esquema
const UsuarioSchema = new mongoose.Schema({
  nombre: String,
  correo: String
});

const Usuario = mongoose.model("Usuario", UsuarioSchema);

// 📥 Ruta para guardar datos
app.post("/api/usuarios", async (req, res) => {
  const { nombre, correo } = req.body;

  const nuevoUsuario = new Usuario({ nombre, correo });
  await nuevoUsuario.save();

  res.json({ mensaje: "Usuario guardado correctamente" });
});

// 🌍 Puerto dinámico (Render)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("🚀 Servidor corriendo en puerto", PORT);
});
