import * as ProductService from "../services/product.service.js";

export async function createProduct(req, res) {
  const { name, productTypeId, colourIds } = req.body;

  try {
    const product = await ProductService.createProduct({ name, productTypeId, colourIds });
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function getProducts(req, res) {
  const products = await ProductService.listProducts();
  res.json(products);
}

export async function getProduct(req, res) {
  const product = await ProductService.getProductById(req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });

  res.json({
    id: product.id,
    name: product.name,
    productType: product.productType.name,
    colours: product.colours.map((c) => c.colour.name),
  });
}
