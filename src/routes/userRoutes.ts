import { Router } from "express";
import type { Request, Response } from "express";
import User from "../models/User.js";

const router = Router();

// GET all users
router.get("/users", async (req: Request, res: Response) => {
  const users = await User.findAll();
  res.json(users);
});

// POST new user
router.post("/users", async (req: Request, res: Response) => {
  const { nom, prenom } = req.body;

  if (!nom || !prenom) {
    return res.status(400).json({ error: "nom et prenom sont requis" });
  }

  const user = await User.create({ nom, prenom });
  res.status(201).json(user);
});

// DELETE user
router.delete("/users/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const deleted = await User.destroy({
    where: { id },
  });

  if (!deleted) {
    return res.status(404).json({ error: "Utilisateur introuvable" });
  }

  return res.status(204).send();
});

export default router;
