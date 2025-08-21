import * as ProductService from "../services/product.service.js";
import { productResponseSchema } from '../schemas/product.schema.js';

export async function createProduct(req, res) {
  try {
    const { name, productTypeId, colourIds } = req.body;
    const product = await ProductService.createProduct({ name, productTypeId, colourIds });

    const response = productResponseSchema(product);
    res.status(201).json(response);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function getProducts(req, res) {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const page = parseInt(req.query.page) || 1;
    
    const products = await ProductService.getProductsList(page, limit);

    const response = products.map(productResponseSchema);
    res.json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
}

export async function getProduct(req, res) {
  const product = await ProductService.getProductById(req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });

  const response = productResponseSchema(product);
  res.json(response);
}

export async function getProductTypes(req, res) {
  try {
    const productTypes = await ProductService.getProductTypeList();

    res.json(productTypes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
}