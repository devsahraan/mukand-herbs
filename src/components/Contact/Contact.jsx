import React from 'react'
import './contact.css'

function Contact() {
  return (
    <>
      <div className="contact-container mt-5 mb-5">
        <div className="contact-left">
          <div className="contact-heading">
            <h5>Contact Us</h5>
          </div>

          <div className="contact-desc text-secondary">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, quae qui. Labore dolor numquam amet
              earum repudiandae adipisci expedita doloremque ut, debitis esse unde reprehenderit consequatur porro
              quia quaerat. Debitis fugit recusandae quasi fuga?
            </p>
          </div>
          <hr className="text-secondary" />
          <div className="contact-address d-flex align-items-center">
            <lord-icon src="https://cdn.lordicon.com/surcxhka.json" trigger="hover" style={{ width: "30px", height: "30px" }}>
            </lord-icon>
            <span><strong>Address :</strong>&nbsp; No 40 Prince Road 133/2 Hyderabad City</span>
          </div>
          <hr className="text-secondary" />
          <div className="contact-email d-flex align-items-center">
            <lord-icon src="https://cdn.lordicon.com/aycieyht.json" trigger="hover" style={{ width: "30px", height: "30px" }}>
            </lord-icon>
            <span><strong>&nbsp;Email :</strong> &nbsp; sahraankhosani25@gmail.com</span>
          </div>
        </div>

        <div className="contact-right">
          <div className="contact-heading">
            <h5>Tell Us Your Project</h5>
          </div>

          <form action="" className="contact-form">
            <div className="contact-row">
              <label>Your Name (required)</label>
              <input type="text" />
            </div>
            <div className="contact-row">
              <label>Your Email (required)</label>
              <input type="text" />
            </div>
            <div className="contact-row">
              <label>Subject (required)</label>
              <input type="text" />
            </div>
            <div className="contact-row">
              <label>Message (required)</label>
              <textarea></textarea>
            </div>
            <div className="send-btn">
              <button className="btn btn-dark" type="submit">Send</button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default Contact
