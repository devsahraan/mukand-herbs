// MyModal.js
import React from 'react';
import { Modal, Button } from 'react-bootstrap';
import './LoginModal.css'

function LoginModal({ show, handleClose }) {
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
      </Modal.Header>

      <Modal.Body>
        <div className="content342">
          <div className="m-h">
            <h4>Sign IN</h4>
          </div>

          <div className="inputs">
            <input type="email" name="email" placeholder="Email" />
            <input type="password" name="password" placeholder="Password" />
          </div>

          <div className="buttons-c">
            <button id="bt1">SIGN IN</button>
          </div>

          <div className="already-account">
            <span>
              Don’t have an account?{' '}
              <span data-bs-toggle="modal" data-bs-target="#staticBackdrop2">
                Register
              </span>
            </span>
          </div>
        </div>
      </Modal.Body>

      
    </Modal>
  );
}

export default LoginModal;
