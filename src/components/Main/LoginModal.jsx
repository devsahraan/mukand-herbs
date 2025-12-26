// MyModal.js
import {React} from 'react';
import { Modal, Button, Spinner } from 'react-bootstrap';
import './LoginModal.css'
import { loginUser } from '../../api/loginUser';
import {showSuccess} from '../../hooks/successToast';
import {showError} from '../../hooks/errorToast';
import { useState } from 'react';

function LoginModal({ show, handleClose , onLoginSuccess}) {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    const result = await loginUser(email, password);

    if(result.success){
      showSuccess(result.message);
      setLoading(false);
      localStorage.setItem('loggedemail', result.data.email);
      handleClose();
      onLoginSuccess();
    } else {
      setLoading(false);
       showError(result.message);
    }
  }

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
            <input type="email" name="email" placeholder="Email"  onChange={(e) => setEmail(e.target.value)} />
            <input type="password" name="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
          </div>

          <div className="buttons-c">
            <button id="bt1" onClick={handleLogin}>SIGN IN {
              loading ? <Spinner style={{width:"20px",height:"20px"}} animation='border'></Spinner> : ""
            }</button>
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
