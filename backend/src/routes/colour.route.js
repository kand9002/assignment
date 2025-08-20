import { Router } from "express";
import * as colourController from "../controllers/colour.controller.js";

const router = Router();

router.get("/", colourController.getColours);

export default router;
