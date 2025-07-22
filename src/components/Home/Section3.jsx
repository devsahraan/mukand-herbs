import React from 'react'
import "./Section3.css"

function Section3() {
  return (
    <div className="section-03">
            <div className="box-deliver">
                <div className="ship-logo">
                    <img src="/shipping1.webp" alt=""/>
                </div>
                <div className="ship-text">
                    <h6>Fast Delivery</h6>
                    <p>Free shipping around the world for all orders over $120</p>

                </div>
            </div>
            <div className="box-deliver rows">
                <div className="ship-logo">
                    <img src="/shipping1.webp" alt=""/>
                </div>
                <div className="ship-text">
                    <h6>Safe Payment</h6>
                    <p>With our payment gateway, don’t worry
                        about your information</p>

                </div>
            </div>
            <div className="box-deliver">
                <div className="ship-logo">
                    <img src="/shipping1.webp" alt=""/>
                </div>
                <div className="ship-text">
                    <h6>Friendly Services</h6>
                    <p>You have 30-day return guarantee for
                        every single order</p>

                </div>
            </div>
        </div>
  )
}

export default Section3
