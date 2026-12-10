import { Router } from "express";
import { atualizarExpedicao, atualizarStatusExpedicao, buscarExpedicao, cadastrarExpedicao,excluirExpedicao,listarExpedicoes } from "../controllers/expedicaoController.js";

export const expedicaoRoutes = Router();

expedicaoRoutes.post("/",cadastrarExpedicao);
expedicaoRoutes.get("/",listarExpedicoes);
expedicaoRoutes.get("/:id",buscarExpedicao);
expedicaoRoutes.put("/:id",atualizarExpedicao);
expedicaoRoutes.delete("/:id",excluirExpedicao);
expedicaoRoutes.patch("/:id/status",atualizarStatusExpedicao);
