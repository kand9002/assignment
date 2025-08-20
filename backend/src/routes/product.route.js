import { Router } from "express";
import { validateRequest } from "../middleware/validateRequest.js";
import { createProductSchema } from "../schemas/product.schema.js";
import * as productController from "../controllers/product.controller.js";

const router = Router();

router.post("/", createProductSchema, validateRequest, productController.createProduct);
router.get("/", productController.getProducts);

router.get("/types", productController.getProductTypes);

router.get("/:id", productController.getProduct);

export default router;
