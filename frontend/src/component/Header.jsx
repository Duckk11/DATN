{/* Header */ }
import "../assets/css/templatemo.css"
import "../assets/css/bootstrap.min.css"
import "../assets/css/fontawesome.css"
import "../assets/css/fontawesome.min.css"
import "../assets/css/slick-theme.css"
import "../assets/css/slick-theme.min.css"
import "../assets/css/slick.min.css"
import "../assets/css/templatemo.min.css"
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Header(props) {
  const navigate = useNavigate();
  const { items } = useCart();
  const count = items.reduce((s, p) => s + (p.qty || 0), 0);
  const [openPreview, setOpenPreview] = useState(false);

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-light shadow">
        <div className="container d-flex justify-content-between align-items-center">

          <a className="navbar-brand text-success logo h1 align-self-center" href="index.html">
            Tao eCom
          </a>

          <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#templatemo_main_nav" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="align-self-center collapse navbar-collapse flex-fill  d-lg-flex justify-content-lg-between" id="templatemo_main_nav">
            <div className="flex-fill">
              <ul className="nav navbar-nav d-flex justify-content-between mx-lg-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/about">About</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/Product">Shop</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/contact">Contact</Link>
                </li>
              </ul>

            </div>
            <div className="navbar align-self-center d-flex">
              <div className="d-lg-none flex-sm-fill mt-3 mb-4 col-7 col-sm-auto pr-3">
                <div className="input-group">
                  <input type="text" className="form-control" id="inputMobileSearch" placeholder="Search ..." />
                  <div className="input-group-text">
                    <i className="fa fa-fw fa-search"></i>
                  </div>
                </div>
              </div>
              <a className="nav-icon d-none d-lg-inline" href="#" data-bs-toggle="modal" data-bs-target="#templatemo_search">
                <i className="fa fa-fw fa-search text-dark mr-2"></i>
              </a>
              <a className="nav-icon position-relative text-decoration-none" href="#">
                <i className="fa fa-fw fa-cart-arrow-down text-dark mr-1"></i>
                <span className="position-absolute top-0 left-100 translate-middle badge rounded-pill bg-light text-dark">7</span>
              </a>
              <a className="nav-icon position-relative text-decoration-none" href="#">
                <i className="fa fa-fw fa-user text-dark mr-3"></i>
                <span className="position-absolute top-0 left-100 translate-middle badge rounded-pill bg-light text-dark">+99</span>
              </a>
              <div style={{ position: "relative", display: "inline-block" }}>
                <button
                  type="button"
                  aria-label="Giỏ hàng"
                  className="btn btn-outline-secondary"
                  onClick={() => navigate("/shop_cart")}
                  onMouseEnter={() => setOpenPreview(true)}
                  onMouseLeave={() => setOpenPreview(false)}
                >
                  🛒 {count > 0 && <span style={{ marginLeft: 6, fontWeight: 600 }}>({count})</span>}
                </button>

                {/* Preview nhỏ khi hover */}
                {openPreview && (
                  <div
                    style={{
                      position: "absolute",
                      right: 0,
                      top: "calc(100% + 8px)",
                      width: 280,
                      background: "#fff",
                      border: "1px solid #ddd",
                      boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
                      borderRadius: 6,
                      padding: 10,
                      zIndex: 9999,
                    }}
                  >
                    {items.length === 0 ? (
                      <div>Giỏ hàng trống</div>
                    ) :
                      (
                        <>
                          <ul style={{ listStyle: "none", padding: 0, margin: 0, maxHeight: 220, overflow: "auto" }}>
                            {items.map((it) => (
                              <li key={it.id} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #f1f1f1" }}>
                                <div style={{ maxWidth: 160 }}>
                                  <div style={{ fontSize: 14, fontWeight: 600 }}>{it.name}</div>
                                  <div style={{ fontSize: 12, color: "#666" }}>{it.qty} × {(Number(it.price) || 0).toLocaleString()}</div>
                                </div>
                                <div style={{ alignSelf: "center", fontWeight: 700 }}>{(Number(it.price || 0) * it.qty).toLocaleString()}</div>
                              </li>
                            ))}
                          </ul>
                          <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between" }}>
                            <button className="btn btn-sm btn-primary" onClick={() => navigate("/shop_cart")}>Xem giỏ</button>
                          </div>
                        </>
                      )}
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </nav>
    </header>
  );
}

export default Header;