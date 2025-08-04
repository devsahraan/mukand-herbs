// MyModal.js
import React from 'react';

function MyModal({ show, handleClose }) {
  return (
    <div class="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" style="display: none;" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header border-0">
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="content342">
                        <div class="m-h">
                            <h4>Sign IN</h4>
                        </div>
                        <div class="inputs">
                            <input type="email" name="name" placeholder="Email" />
                            <input type="password" name="name" placeholder="Password" />
                        </div>

                        <div class="buttons-c">
                            <button id="bt1">SIGN IN</button>
                        </div>

                        <div class="already-account">
                            <span>Dont have an account? <span data-bs-toggle="modal" data-bs-target="#staticBackdrop2">Register</span></span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
  );
}

export default MyModal;
