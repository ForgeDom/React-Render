import React, { useContext, useMemo } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

  const total = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price, 0);
  }, [cartItems]);

  return (
    <div style={{ border: "1px solid #ddd", padding: 16, borderRadius: 8 }}>
      <h2>Кошик</h2>

      {cartItems.length === 0 ? (
        <p>Кошик порожній</p>
      ) : (
        <>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {cartItems.map((item, index) => (
              <li
                key={index}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                  background: "#fff5f5",
                  padding: "6px 10px",
                  borderRadius: 4,
                }}
              >
                <span>
                  {item.name} — {item.price}$
                </span>
                <button onClick={() => removeFromCart(index)}>
                  Видалити
                </button>
              </li>
            ))}
          </ul>

          <p style={{ marginTop: 12 }}>
            <strong>Сума:</strong> {total}$
          </p>

          <button onClick={clearCart} style={{ marginTop: 8 }}>
            Очистити кошик
          </button>
        </>
      )}
    </div>
  );
}
