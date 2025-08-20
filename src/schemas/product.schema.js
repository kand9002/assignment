import { body } from "express-validator";

export const createProductSchema = [
  body("name")
    .isString()
    .notEmpty()
    .withMessage("Name is required"),

  body("productTypeId")
    .isInt()
    .withMessage("Product type id must be an integer"),

  body("colourIds")
    .isArray({ min: 1 })
    .withMessage("At least one colour id is required")
    .custom((ids) => ids.every(Number.isInteger))
    .withMessage("Colour ids must be integers"),
];
