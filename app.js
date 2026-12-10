import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { produtoRoutes } from "./routes/produtoRoutes.js";
import { expedicaoRoutes } from "./routes/expedicaoRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const app = express();
app.use(express.json());

app.use("/produtos", produtoRoutes);
app.use("/expedicoes", expedicaoRoutes);

// Interface de testes da API
app.use(express.static(path.join(__dirname, "public")));
