import React from 'react'

function TotalPaymet() {
  return (
    <>
     <div className="container mb-4">
    <div className="cart-total border w-50">
      <div className="cart-head bg-dark p-2 text-light">
        <strong>CART TOTAL</strong>
      </div>
      <div className="cart-cont p-3">
        <div className="total-row">
          <strong>Subtotal</strong>
          <strong className="increase">PKR : 1400</strong>
        </div>
        <div className="total-row">
          <strong>Shipping</strong>
          <strong className="increase">PKR : 150</strong>
        </div>
        <hr className="w-90 m-auto" />
        <div className="total-row mt-3">
          <strong>Total</strong>
          <strong className="increase">PKR : 1550</strong>
        </div>
        <div className="checkout_btn mt-3">
          <button className="text-light p-2 border-0 checkout-btn bg-success rounded">Proceed To Checkout</button>
        </div>
      </div>
    </div>
  </div>
    </>
  )
}

export default TotalPaymet