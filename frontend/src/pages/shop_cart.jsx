import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ShopCart() {
  const { items, removeItem, updateQty, clearCart, total } = useCart();
  const navigate = useNavigate();

  return (
    <div className="container py-4">
      <h2>Giỏ hàng</h2>

      {items.length === 0 ? (
        <div>
          <p>Giỏ hàng trống.</p>
          <button className="btn btn-primary" onClick={() => navigate("/")}>
            Tiếp tục mua sắm
          </button>
        </div>
      ) : (
        <>
          <div className="list-group mb-3">
            {items.map(it => (
              <div key={it.id} className="list-group-item d-flex align-items-center">
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700 }}>{it.name}</div>
                  <div style={{ color: "#666" }}>{(Number(it.price) || 0).toLocaleString()} VND</div>
                </div>

                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <input
                    type="number"
                    min={1}
                    value={it.qty}
                    onChange={e => updateQty(it.id, Number(e.target.value || 1))}
                    style={{ width: 70 }}
                    className="form-control"
                  />
                  <div style={{ width: 140, textAlign: "right", fontWeight: 700 }}>
                    {(Number(it.price || 0) * it.qty).toLocaleString()} VND
                  </div>
                  <button className="btn btn-outline-danger btn-sm ms-2" onClick={() => removeItem(it.id)}>
                    Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <div>
              <button className="btn btn-secondary" onClick={() => navigate("/")}>
                Tiếp tục mua sắm
              </button>
              <button className="btn btn-outline-danger ms-2" onClick={clearCart}>
                Xóa tất cả
              </button>
            </div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>
              Tổng: {Number(total || 0).toLocaleString()} VND
              <button className="btn btn-success ms-3" onClick={() => alert("Thêm xử lý thanh toán ở đây")}>
                Thanh toán
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}


