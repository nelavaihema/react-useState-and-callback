import { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
};

function App1() {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "mobile", price: 5000 },
    { id: 2, name: "lap", price: 50080 },
    { id: 3, name: "desk", price: 24000 },
  ]);

  // Filter expensive products
  const expensive = products.filter(
    (product) => product.price > 20000
  );

  // Check if all products satisfy condition
  const allSatisfy = products.every(
    (product) => product.price > 4000
  );

  // Add new product
  const addProduct = () => {
    const newProduct: Product = {
      id: products.length + 1,
      name: "TV",
      price: 30000,
    };

    setProducts([...products, newProduct]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Products</h2>

      {products.map((product) => (
        <div key={product.id}>
          <strong>{product.name}</strong>
          <p>₹{product.price}</p>
        </div>
      ))}

      <button onClick={addProduct}>Add Product</button>

      <h2>Expensive Products</h2>

      {expensive.map((product) => (
        <div key={product.id}>
          <strong>
            {product.name} - ₹{product.price}
          </strong>
        </div>
      ))}

      <h4>All price greater than 4000?</h4>
      <h3>{allSatisfy ? "Yes" : "No"}</h3>
    </div>
  );
}

export default App1;