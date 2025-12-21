import express from "express";
import { subscribeNewsletter } from "./newsletter.controller.js";


export const router = express.Router();

router.post("/subscribe",subscribeNewsletter);
// router.get("/active",);
// router.get("/trash", );
// router.patch("/trash/:id", );
// router.patch("/restore/:id", );
// router.delete("/permanent/:id",);

 
