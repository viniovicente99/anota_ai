import { Router } from "express";
import anotacaoController from "../controllers/anotacaoController.js";


const routes = Router();

routes
    .get("/anotacao", anotacaoController.getAll )
    .get("/anotacao/:id_anotacao", anotacaoController.getbyID)
    .post("/anotacao", anotacaoController.create)

export default routes;



