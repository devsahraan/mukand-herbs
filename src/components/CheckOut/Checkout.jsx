import React from "react";
import "./Checkout.css"; // your separate CSS file

function Checkout() {
  return (
    <div className="checkout-div">
      {/* Left Side - Billing Details */}
      <div className="checkout-left">
        <div className="check-heading">
          <p className="m-0">Billing Details</p>
        </div>

        <div className="checkout-form">
          <form className="save_order">
            <div className="h-r-f">
              <div className="f-name">
                <label htmlFor="name">First Name *</label>
                <input type="text" id="name" name="customername" required />
              </div>
              <div className="l-name">
                <label htmlFor="lastname">Last Name *</label>
                <input type="text" id="lastname" name="customerlastname" />
              </div>
            </div>

            <div className="v-r-f">
              <div className="company-name">
                <label>Country *</label>
                <select name="country" required>
                  <option value="">Select Country</option>
                  <option value="Pakistan">Pakistan</option>
                </select>
              </div>

              <div className="province-name">
                <label>Province *</label>
                <select name="province" required>
                  <option value="">Select Province</option>
                  <option value="Sindh">Sindh</option>
                </select>
              </div>

              <div className="city-name">
                <label>City *</label>
                <select name="city" required>
                  <option value="">Select City</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Karachi">Karachi</option>
                  <option value="Sukkur">Sukkur</option>
                  <option value="Nawabshah">Nawabshah</option>
                </select>
              </div>

              <div className="address">
                <label>Address</label>
                <input type="text" name="address" required />
              </div>
            </div>

            <div className="h-r-f">
              <div className="phone">
                <label>Email *</label>
                <input type="email" name="email" required />
              </div>
              <div className="email">
                <label>Phone *</label>
                <input
                  type="text"
                  name="phone"
                  required
                  onInput={(e) =>
                    (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
                  }
                />
              </div>
            </div>

            <div className="v-r-f">
              <div className="order-notes">
                <label>Order Notes (Optional)</label>
                <input type="text" name="ordernotes" />
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Right Side - Order Summary */}
      <div className="checkout-right">
        <div className="check-heading">
          <p className="m-0">Your order</p>
        </div>

        <table className="table mt-3 table-bordered">
          <thead className="table-dark">
            <tr className="text-center">
              <th scope="col">Product</th>
              <th scope="col">Total</th>
            </tr>
          </thead>
          <tbody className="border">
            <tr className="text-center">
              <td>
                <span className="bold-500">Organic Kalonji Seeds</span> × 2
              </td>
              <td className="bold-600">PKR : 800</td>
            </tr>
            <tr className="text-center">
              <td>
                <span className="bold-500">Pure Neem Oil</span> × 1
              </td>
              <td className="bold-600">PKR : 600</td>
            </tr>
            <tr className="text-center">
              <td>
                <span className="bold-600">Cart Subtotal</span>
              </td>
              <td className="bold-600">PKR : 1400</td>
            </tr>
            <tr className="text-center">
              <td>
                <span className="bold-600">Shipping</span>
              </td>
              <td className="bold-600">PKR : 150</td>
            </tr>
            <tr className="text-center">
              <td>
                <span className="bold-600">Order Total</span>
              </td>
              <td className="bold-600">PKR : 1550</td>
            </tr>
          </tbody>
        </table>

        <div className="checkout-options">
          <div className="c-op">
            <h4>Payment Method</h4>
            <button className="btn p-0 mt-2" type="button">
              <input
                className="form-check-input"
                type="radio"
                name="paymentMethod"
                id="cashOnDelivery"
                value="CashOnDelivery"
                required
              />
              <label
                className="form-check-label ms-2"
                htmlFor="cashOnDelivery"
              >
                Cash on Delivery
              </label>
            </button>
          </div>

          <div className="confirm-order">
            <button className="btn btn-success mt-3" type="submit">
              Confirm Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
