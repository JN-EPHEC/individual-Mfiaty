import express from "express";
import type { Request, Response } from "express";
import userRoutes from "./routes/userRoutes.js";

import sequelize from "./config/database.js";
import User from "./models/User.js";

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

app.use(express.static(path.join(__dirname, "../public")));

app.use("/api", userRoutes);

const PORT = 3000;

type Etudiant = {
  id: number;
  nom: string;
  prenom: string;
};

const etudiants: Etudiant[] = [
  { id: 1, nom: "Dupont", prenom: "Jean" },
  { id: 2, nom: "Martin", prenom: "Sophie" },
  { id: 3, nom: "Doe", prenom: "John" },
];

app.get("/", (req: Request, res: Response) => {
  res.send("Bienvenue sur mon serveur API");
});

app.get("/api/data", (req: Request, res: Response) => {
  res.json(etudiants);
});

app.get("/api/hello/:name", (req: Request, res: Response) => {
  const name = req.params.name;

  res.json({
    message: `Bonjour ${name}`,
    timestamp: new Date().toISOString(),
  });
});

//app.listen(PORT, () => {
//  console.log(`Serveur lancé sur http://localhost:${PORT}`);
//});

sequelize
  .sync()
  .then(() => {
    console.log("✅ Sequelize connecté & modèles synchronisés");
    app.listen(PORT, () => {
      console.log(`Serveur lancé sur http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Erreur DB:", err);
  });
