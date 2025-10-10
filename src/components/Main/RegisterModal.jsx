// MyModal.js
import React from 'react';
import { Modal } from 'react-bootstrap';

function RegisterModal({ show, handleClose }) {
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
      </Modal.Header>

      <Modal.Body>
        <div className="content342">
          <div className="m-h">
            <h4>Sign Up</h4>
          </div>

          <div className="inputs">
            <input type="text" name="fullName" placeholder="Full Name" />
            <input type="email" name="email" placeholder="Email" />
            <input type="password" name="password" placeholder="Password" />
            <input type="password" name="confirmPassword" placeholder="Confirm Password" />
          </div>

          <div className="buttons-c">
            <button id="bt1">SIGN UP</button>
          </div>

          <div className="already-account">
            <span>
              Already have an account?{' '}
              <span data-bs-toggle="modal" data-bs-target="#staticBackdrop">
                Login
              </span>
            </span>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default RegisterModal;
