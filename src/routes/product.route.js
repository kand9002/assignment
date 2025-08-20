import { Router } from "express";
import { validateRequest } from "../middleware/validateRequest.js";
import { createProductSchema } from "../schemas/product.schema.js";
import { createProduct, getProduct, getProducts } from "../controllers/product.controller.js";

const router = Router();

router.post("/", createProductSchema, validateRequest, createProduct);
router.get("/", getProducts);

router.get("/:id", getProduct);

export default router;
