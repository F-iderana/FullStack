import { Request, Response, NextFunction } from "express";
import * as EtudiantModel from "../models/etudiant.model";

export async function getAll(req: Request, res: Response, next: NextFunction) {
    try {
        const etudiants = await EtudiantModel.getAllEtudiants();
        res.status(200).json(etudiants);
    } catch (err) {
        next(err);
    }
}

export async function getById(req: Request, res: Response, next: NextFunction) {
    try {
       const etudiant = await EtudiantModel.getEtudiantById(String(req.params.id));
        if (!etudiant) {
            return res.status(404).json({ error: "Étudiant non trouvé" });
        }
        res.status(200).json(etudiant);
    } catch (err) {
        next(err);
    }
}

export async function create(req: Request, res: Response, next: NextFunction) {
    try {
        const { nom, email, niveau } = req.body;
        if (!nom) {
            return res.status(400).json({ error: "Le champ 'nom' est requis" });
        }
        const etudiant = await EtudiantModel.createEtudiant(nom, email, niveau);
        res.status(201).json(etudiant);
    } catch (err) {
        next(err);
    }
}

export async function update(req: Request, res: Response, next: NextFunction) {
    try {
        const { nom, email, niveau } = req.body;
      const etudiant = await EtudiantModel.updateEtudiant(String(req.params.id), nom, email, niveau);
        if (!etudiant) {
            return res.status(404).json({ error: "Étudiant non trouvé" });
        }
        res.status(200).json(etudiant);
    } catch (err) {
        next(err);
    }
}

export async function patch(req: Request, res: Response, next: NextFunction) {
    try {
const etudiant = await EtudiantModel.patchEtudiant(String(req.params.id), req.body);
        if (!etudiant) {
            return res.status(404).json({ error: "Étudiant non trouvé" });
        }
        res.status(200).json(etudiant);
    } catch (err) {
        next(err);
    }
}

export async function remove(req: Request, res: Response, next: NextFunction) {
    try {
const etudiant = await EtudiantModel.deleteEtudiant(String(req.params.id));
        if (!etudiant) {
            return res.status(404).json({ error: "Étudiant non trouvé" });
        }
        res.status(200).json({ message: "Étudiant supprimé", etudiant });
    } catch (err) {
        next(err);
    }
}