import express from "express";
import cors from "cors";
import { initDb } from "./config/db";
import etudiantsRoutes from "./routes/etudiants.routes";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 30000;

app.get("/", (req, res) => {
    res.send("Hello world from Backend!");
});

app.use("/etudiants", etudiantsRoutes);

app.use(errorHandler);

app.listen(PORT, async () => {
    await initDb();
    console.log(`Server running on port ${PORT}`);
});