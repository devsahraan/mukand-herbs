// MyModal.js
import React, { useRef, useState } from "react";
import { Modal } from "react-bootstrap";
import "./VerifyOtp.css";
import { verifyUserOtp } from "../../api/verifyUserOtp";
import {showSuccess} from '../../hooks/successToast';
import {showError} from '../../hooks/errorToast';
import { useEffect } from "react";

function VerifyModal({ show, handleClose }) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputsRef = useRef([]);

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };


  

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handleSubmit = async (e) => {
    const enteredOtp = otp.join("");
    const userEmail = localStorage.getItem("tempemail");

    const result = await verifyUserOtp(userEmail, enteredOtp);

    if(result.success){
      showSuccess(result.message);
      handleClose();
    } else {
           showError(result.message);

    }

  };

  useEffect(() => {
  if (show) {
    setOtp(["", "", "", "", "", ""]);
  }
}, [show]);

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton />

      <Modal.Body>
        <div className="content342">
          <div className="m-h">
            <h4>Verify Otp</h4>
          </div>
          <div className="resend-text">
            <p>Please enter the 6-digit OTP sent to your email.</p>
          </div>
          <div className="inputs-verify">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputsRef.current[index] = el)}
                type="text"
                inputMode="numeric"
                pattern="\d*"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="otp-input-verify"
              />
            ))}
          </div>
          <div className="d-flex justify-content-end resendotp">
             <button className="btn p-0 mt-1 fw-semibold">Resend Otp</button>
          </div>
          

          <div className="buttons-c">
            <button id="bt1" onClick={handleSubmit}>
              VERIFY
            </button>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default VerifyModal;
