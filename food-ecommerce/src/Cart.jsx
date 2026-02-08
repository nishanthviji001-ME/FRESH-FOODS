import React, { useState } from "react";
import { useProductContext } from "./ProductContext";
import "./CartPage.css"; // ✅ Import new purple theme styles

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, total, clearCart } =
    useProductContext();
  const [showCheckout, setShowCheckout] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    payment: "cod",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Thank you, ${formData.name}! Your order totaling $${total.toFixed(
        2
      )} has been placed successfully.`
    );
    clearCart();
    setShowCheckout(false);
  };

  return (
    <div className="cart-page vh-100 vw-100 overflow-auto">
      <div className="container py-5">
        <h1 className="text-purple fw-bold mb-4 text-center">Your Cart 🛒</h1>

        {/* Empty Cart */}
        {cart.length === 0 && !showCheckout && (
          <div className="text-center text-muted py-5 fs-5">
            Your cart is empty — start shopping now!
          </div>
        )}

        {/* Cart Table */}
        {cart.length > 0 && !showCheckout && (
          <>
            <div className="table-responsive shadow-sm rounded bg-white p-3 mb-4">
              <table className="table align-middle mb-0">
                <thead className="purple-header">
                  <tr>
                    <th>Product</th>
                    <th className="text-center">Quantity</th>
                    <th>Price</th>
                    <th>Total</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id}>
                      <td className="fw-semibold">{item.name}</td>
                      <td className="text-center">
                        <div className="btn-group btn-group-sm" role="group">
                          <button
                            className="btn btn-outline-purple"
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            -
                          </button>
                          <span className="btn btn-light border">
                            {item.quantity}
                          </span>
                          <button
                            className="btn btn-outline-purple"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td>${item.price.toFixed(2)}</td>
                      <td>${(item.price * item.quantity).toFixed(2)}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => removeFromCart(item.id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Subtotal + Checkout */}
            <div className="d-flex justify-content-between align-items-center">
              <h4 className="fw-bold text-purple">
                Subtotal: ${total.toFixed(2)}
              </h4>
              <button
                className="btn btn-lg btn-purple px-5 py-2 shadow"
                onClick={() => setShowCheckout(true)}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}

        {/* Checkout Form */}
        {showCheckout && (
          <div className="checkout-form bg-white p-5 rounded shadow-sm mt-4">
            <h2 className="fw-bold text-purple mb-4 text-center">
              Delivery Details 🚚
            </h2>

            <form onSubmit={handleSubmit} className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Phone Number</label>
                <input
                  type="tel"
                  className="form-control"
                  name="phone"
                  placeholder="9876543210"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">
                  Delivery Address
                </label>
                <textarea
                  className="form-control"
                  name="address"
                  placeholder="123, Violet Street, City, ZIP"
                  rows="3"
                  value={formData.address}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Payment Method</label>
                <select
                  className="form-select"
                  name="payment"
                  value={formData.payment}
                  onChange={handleChange}
                >
                  <option value="cod">Cash on Delivery</option>
                  <option value="card">Credit/Debit Card</option>
                  <option value="upi">UPI / Wallet</option>
                </select>
              </div>

              <div className="col-12 d-flex justify-content-between mt-4">
                <button
                  type="button"
                  className="btn btn-outline-purple"
                  onClick={() => setShowCheckout(false)}
                >
                  ← Back to Cart
                </button>
                <button type="submit" className="btn btn-purple px-5">
                  Confirm Order
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
