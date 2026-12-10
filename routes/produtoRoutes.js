import { Router } from "express";
import { alterarProdutos, apagarProdutos, buscarProdutoId, cadastrarProdutos, listarProdutos } from "../controllers/produtoController.js";

export const produtoRoutes = Router()

produtoRoutes.get("/",listarProdutos)
produtoRoutes.get("/:id",buscarProdutoId)
produtoRoutes.post("/",cadastrarProdutos)    
produtoRoutes.put("/:id",alterarProdutos)
produtoRoutes.delete("/:id",apagarProdutos)