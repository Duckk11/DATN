import "../../assets/css/templatemo.css";
import "../../assets/css/bootstrap.min.css";
import "../../assets/css/fontawesome.css";
import "../../assets/css/fontawesome.min.css";
import "../../assets/css/slick-theme.css";
import "../../assets/css/slick-theme.min.css";
import "../../assets/css/slick.min.css";
import "../../assets/css/templatemo.min.css";
// js
import "../../assets/js/bootstrap.bundle.min.js";
import "../../assets/js/jquery-1.11.0.min.js";
import "../../assets/js/custom.js";
import "../../assets/js/jquery-migrate-1.2.1.min.js";
import "../../assets/js/slick.min.js";
import "../../assets/js/templatemo.min.js";
import "../../assets/js/templatemo.js";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function Content() {
  const [toast, setToast] = useState({ show: false, message: "" });
  const navigate = useNavigate();
  const { addItem } = useCart();

  useEffect(() => {
    let timer;
    if (toast.show) {
      timer = setTimeout(() => setToast({ show: false, message: "" }), 3000);
    }
    return () => clearTimeout(timer);
  }, [toast.show]);

  // sample product list (thay bằng dữ liệu thực nếu có)
  const products = [
    {
      id: "p1",
      name: "Oupidatat non",
      price: 250,
      stock: 5,
      img: "https://th.bing.com/th/id/OIP.iejrTM5skKvz3Stbcpbv_AHaHa?o=7&cb=12rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      id: "p2",
      name: "Oupidatat non",
      price: 250,
      stock: 0, // ví dụ hết hàng để test toast
      img: "https://th.bing.com/th/id/OIP.iejrTM5skKvz3Stbcpbv_AHaHa?o=7&cb=12rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      id: "p3",
      name: "Oupidatat non",
      price: 250,
      stock: 2,
      img: "https://th.bing.com/th/id/OIP.iejrTM5skKvz3Stbcpbv_AHaHa?o=7&cb=12rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
  ];

  function handleAddToCart(product) {
    if (!product) return;
    if (typeof product.stock !== "undefined" && Number(product.stock) <= 0) {
      setToast({ show: true, message: "Sản phẩm không còn hàng" });
      return;
    }

    // Thêm vào cart: gửi id, name, price; CartContext sẽ duy trì qty
    addItem(
      {
        id: product.id,
        name: product.name,
        price: Number(product.price || 0),
      },
      1
    );

    // Chuyển tới trang giỏ hàng
    navigate("/shop_cart");
  }

  return (
    <>
      {/* Start Content */}
      <div className="container py-5">
        <div className="row">
          <div className="col-lg-3">
            <h1 className="h2 pb-4">Categories</h1>
            <ul className="list-unstyled templatemo-accordion">
              <li className="pb-3">
                <a
                  className="collapsed d-flex justify-content-between h3 text-decoration-none"
                  data-bs-toggle="collapse"
                  href="#collapseIphone"
                  role="button"
                  aria-expanded="false"
                  aria-controls="collapseIphone"
                >
                  Iphone
                  <i className="fa fa-fw fa-chevron-circle-down mt-1"></i>
                </a>
                <ul id="collapseIphone" className="collapse list-unstyled pl-3">
                  <li>
                    <a className="text-decoration-none" href="#">
                      Iphone 16
                    </a>
                  </li>
                  <li>
                    <a className="text-decoration-none" href="#">
                      Iphone 17
                    </a>
                  </li>
                </ul>
              </li>

              <li className="pb-3">
                <a
                  className="collapsed d-flex justify-content-between h3 text-decoration-none"
                  data-bs-toggle="collapse"
                  href="#collapseAirpods"
                  role="button"
                  aria-expanded="false"
                  aria-controls="collapseAirpods"
                >
                  Airpods
                  <i className="fa fa-fw fa-chevron-circle-down mt-1"></i>
                </a>
                <ul id="collapseAirpods" className="collapse list-unstyled pl-3">
                  <li>
                    <a className="text-decoration-none" href="#">
                      Airpods 4
                    </a>
                  </li>
                  <li>
                    <a className="text-decoration-none" href="#">
                      Airpods 4 pro
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div className="col-lg-9">
            <div className="row">
              <div className="col-md-6">
                <ul className="list-inline shop-top-menu pb-3 pt-1">
                  <li className="list-inline-item">
                    <a className="h3 text-dark text-decoration-none mr-3" href="#">
                      All
                    </a>
                  </li>
                  <li className="list-inline-item">
                    <a className="h3 text-dark text-decoration-none mr-3" href="#">
                      Product
                    </a>
                  </li>
                  <li className="list-inline-item">
                    <a className="h3 text-dark text-decoration-none" href="#">
                      2025
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-md-6 pb-4">
                <div className="d-flex">
                  <select className="form-control">
                    <option>Featured</option>
                    <option>A to Z</option>
                    <option>Item</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="row">
              {/* map sản phẩm từ mảng products */}
              {products.map((p) => (
                <div className="col-md-4" key={p.id}>
                  <div className="card mb-4 product-wap rounded-0">
                    <div className="card rounded-0">
                      <img className="card-img rounded-0 img-fluid" src={p.img} alt="product" />
                      <div className="card-img-overlay rounded-0 product-overlay d-flex align-items-center justify-content-center">
                        <ul className="list-unstyled">
                          <li>
                            <a className="btn btn-success text-white" href="#">
                              <i className="far fa-heart"></i>
                            </a>
                          </li>
                          <li>
                            <a className="btn btn-success text-white mt-2" href="#">
                              <i className="far fa-eye"></i>
                            </a>
                          </li>
                          <li>
                            <button
                              type="button"
                              className="btn btn-success text-white mt-2"
                              onClick={() => handleAddToCart(p)}
                            >
                              <i className="fas fa-cart-plus"></i>
                            </button>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="card-body">
                      <a href="#" className="h3 text-decoration-none">
                        {p.name}
                      </a>
                      <ul className="w-100 list-unstyled d-flex justify-content-between mb-0">
                        <li>M/L/X/XL</li>
                        <li className="pt-2">
                          <span className="product-color-dot color-dot-red float-left rounded-circle ml-1"></span>
                          <span className="product-color-dot color-dot-blue float-left rounded-circle ml-1"></span>
                          <span className="product-color-dot color-dot-black float-left rounded-circle ml-1"></span>
                        </li>
                      </ul>
                      <p className="text-center mb-0">${p.price.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="row">
              <ul className="pagination pagination-lg justify-content-end">
                <li className="page-item disabled">
                  <a className="page-link active rounded-0 mr-3 shadow-sm border-top-0 border-left-0" href="#" tabIndex="-1">
                    1
                  </a>
                </li>
                <li className="page-item">
                  <a className="page-link rounded-0 mr-3 shadow-sm border-top-0 border-left-0 text-dark" href="#">
                    2
                  </a>
                </li>
                <li className="page-item">
                  <a className="page-link rounded-0 shadow-sm border-top-0 border-left-0 text-dark" href="#">
                    3
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* End Content */}

      {/* Toast đơn giản */}
      {toast.show && (
        <div
          style={{
            position: "fixed",
            right: 20,
            bottom: 20,
            background: "rgba(0,0,0,0.85)",
            color: "#fff",
            padding: "10px 14px",
            borderRadius: 8,
            boxShadow: "0 6px 18px rgba(0,0,0,0.2)",
            zIndex: 9999,
          }}
        >
          {toast.message}
        </div>
      )}
    </>
  );
}
