// MyModal.js
import React from 'react';
import { Modal } from 'react-bootstrap';
import { registerUser } from '../../api/registerUser';
import { useState } from 'react';
import {showSuccess} from '../../hooks/successToast';



function RegisterModal({ show, handleClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    try {
      const result = await registerUser(formData);
      showSuccess("Registration Successful!");
      handleClose();
    } catch (error) {
      console.error("Registration failed:", error);
    }
  };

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
            <input type="text" name="name" placeholder="Full Name" onChange={handleChange} />
            <input type="email" name="email" placeholder="Email" onChange={handleChange} />
            <input type="password" name="password" placeholder="Password" onChange={handleChange} />
            {/* <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} /> */}
          </div>

          <div className="buttons-c">
            <button id="bt1" onClick={handleSubmit}>SIGN UP</button>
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
