import express, { Express, Request, Response } from "express";

const app: Express = express();
const PORT: number = 3000;

app.use(express.json());

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}

let products: Product[] = [
  { id: 1, name: "Laptop", price: 3500, category: "electronics" },
  { id: 2, name: "Keyboard", price: 150, category: "electronics" },
  { id: 3, name: "Shirt", price: 80, category: "clothing" },
  { id: 4, name: "Book", price: 40, category: "books" },
];

app.get("/products", (req: Request, res: Response) => {
  const { category, minPrice, maxPrice } = req.query;

  let result = [...products];

  if (category) {
    if (typeof category !== "string") {
      return res
        .status(400)
        .json({ message: "La categoría debe ser una cadena de caracteres" });
    }

    result = result.filter((p) => p.category === category);
  }

  if (minPrice) {
    const min = Number(minPrice);

    if (isNaN(min)) {
      return res.status(400).json({ message: "minPrice debe ser un número" });
    }

    result = result.filter((p) => p.price >= min);
  }

  if (maxPrice) {
    const max = Number(maxPrice);

    if (isNaN(max)) {
      return res.status(400).json({ message: "maxPrice debe ser un número" });
    }

    result = result.filter((p) => p.price <= max);
  }

  return res.status(200).json(result);
});

app.get("/products/:id", (req: Request, res: Response) => {
  const { id } = req.params;

  const numericId = Number(id);
  if (isNaN(numericId)) {
    return res.status(400).json({ message: "El id debe de ser un número" });
  }

  const product = products.find((p) => p.id === numericId);

  if (product) {
    return res.status(200).json(product);
  }

  return res.status(404).json({ message: "Producto no encontrado" });
});

app.post("/products", (req: Request, res: Response) => {
  const { name, price, category } = req.body;

  if (!name || !price || !category) {
    return res.status(400).json({
      message: "Se requieren nombre, precio y categoría",
    });
  }

  if (typeof name !== "string") {
    return res.status(400).json({ message: "El nombre debe ser una cadena" });
  }

  if (typeof price !== "number") {
    return res.status(400).json({ message: "El precio debe ser número" });
  }

  if (typeof category !== "string") {
    return res.status(400).json({ message: "Categoría debe ser una cadena" });
  }

  const newId =
    products.length === 0 ? 1 : products[products.length - 1]!.id + 1;

  const newProduct: Product = {
    id: newId,
    name,
    price,
    category,
  };

  products.push(newProduct);

  return res.status(201).json(newProduct);
});

app.put("/products/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, price, category } = req.body;

  const numericId = Number(id);
  if (isNaN(numericId)) {
    return res.status(400).json({ message: "El id debe ser un número" });
  }
  const productIndex = products.findIndex((p) => p.id === numericId);

  if (productIndex === -1) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  const product = products[productIndex]!;

  if (name !== undefined) {
    if (typeof name !== "string") {
      return res.status(400).json({ message: "El nombre debe ser una cadena" });
    }
    product.name = name;
  }

  if (price !== undefined) {
    if (typeof price !== "number") {
      return res.status(400).json({ message: "El precio debe ser un número" });
    }
    product.price = price;
  }

  if (category !== undefined) {
    if (typeof category !== "string") {
      return res
        .status(400)
        .json({ message: "La categoría debe ser una cadena" });
    }
    product.category = category;
  }

  products[productIndex] = product;

  return res.status(200).json(product);
});

app.delete("/products/:id", (req: Request, res: Response) => {
  const { id } = req.params;

  const numericId = Number(id);
  if (isNaN(numericId)) {
    return res.status(400).json({ message: "El id debe ser un número" });
  }

  const product = products.find((p) => p.id === numericId);

  if (!product) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  products = products.filter((p) => p.id !== numericId);

  return res.status(200).json({
    message: "Producto eliminado correctamente",
    product,
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
