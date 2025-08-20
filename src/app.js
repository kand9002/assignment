import express from "express";
import cors from "cors";
import productRoutes from "./routes/product.route.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/products", productRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(400).json({ error: err.message });
});

export default app;