import React, { useContext, useMemo, useState } from "react";
import { CartContext } from "../context/CartContext";

const productsData = [
  { id: 1, name: "Ноутбук", price: 1200 },
  { id: 2, name: "Навушники", price: 150 },
  { id: 3, name: "Мишка", price: 80 },
  { id: 4, name: "Монітор", price: 400 },
  { id: 5, name: "Клавіатура", price: 100 },
];

export default function ProductList() {
  const { addToCart, cartItems } = useContext(CartContext);

  const [sort, setSort] = useState(""); 
  const [minPrice, setMinPrice] = useState("");

  const products = useMemo(() => {
    let data = [...productsData];

    if (minPrice !== "") {
      data = data.filter((p) => p.price >= Number(minPrice));
    }

    if (sort === "asc") {
      data.sort((a, b) => a.price - b.price);
    } else if (sort === "desc") {
      data.sort((a, b) => b.price - a.price);
    }

    return data;
  }, [sort, minPrice]);

  return (
    <div style={{ border: "1px solid #ddd", padding: 16, borderRadius: 8 }}>
      <h2>Список товарів</h2>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input
          type="number"
          placeholder="мін. ціна"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Без сортування</option>
          <option value="asc">Ціна ↑</option>
          <option value="desc">Ціна ↓</option>
        </select>
      </div>

      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {products.map((product) => (
          <li
            key={product.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8,
              background: "#f9f9f9",
              padding: "6px 10px",
              borderRadius: 4,
            }}
          >
            <span>
              {product.name} — {product.price}$
            </span>
            <button onClick={() => addToCart(product)}>Додати в кошик</button>
          </li>
        ))}
      </ul>

      <p style={{ marginTop: 12 }}>
        У кошику зараз: <strong>{cartItems.length}</strong>
      </p>
    </div>
  );
}
