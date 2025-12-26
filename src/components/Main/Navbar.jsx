import React, { use, useEffect, useRef, useState } from "react";
import "../Main/Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import useProgressbar from "../../hooks/useProgress";
import LoginModal from "./LoginModal";
import RegisterModal from "./RegisterModal";
import VerifyModal from "./VerifyOtp";

function Navbar({ setProgress }) {
  const handleprogress = useProgressbar({ setProgress });
  const [loginModal, setloginModal] = useState(false);
  const [registerModal, setregisterModal] = useState(false);
  const [verifyModal, setverifyModal] = useState(false);

  const handleloginShow = () => setloginModal(true);
  const handleloginClose = () => setloginModal(false);

  const handleregisterShow = () => setregisterModal(true);
  const handleregisterClose = () => setregisterModal(false);

  const handleverifyShow = () => setverifyModal(true);
  const handleverifyClose = () => setverifyModal(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = () => {
    isLogined();
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedemail");
    setIsLoggedIn(false);
  }

  const isLogined = () => {
    const email = localStorage.getItem("loggedemail");

    if (email) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  };

  useEffect(() => {
    isLogined();
  }, []);

  return (
    <nav className="navbar p-0">
      <div className="top-place">
        <div className="topleft-side">
          <div className="logo">
            <img
              src="/logo.png"
              alt=""
              className="logo1"
              id="logo"
              height={65}
            />
            <img src="/logo2.png" alt="" className="logo2"></img>
          </div>
        </div>
        <div className="topright-side">
          <div className="search-bar">
            <div className="select-categ d-flex align-items-center">
              <select className="form-select outline-0" id="select">
                <option value="s">Select Categories</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
              </select>
              <div className="line"></div>
            </div>
            <div className="search ms-2 d-flex align-items-center">
              <input type="text" id="search" placeholder="Search Product ..." />
              <lord-icon
                src="https://cdn.lordicon.com/wjyqkiew.json"
                trigger="hover"
                style={{ width: "36px", height: "36px" }}
              ></lord-icon>
            </div>
          </div>
          <div className="icons-buttons ms-2 ">
            <div
              className="wishlist ms-2 position-relative"
              onClick={() => handleprogress(85, "/wishlist")}
            >
              <lord-icon
                src="https://cdn.lordicon.com/jjoolpwc.json"
                trigger="hover"
                style={{ width: "40px", height: "40px" }}
              ></lord-icon>
              <div className="number-things">0</div>
            </div>
            <div
              className="cart ms-2 mb-2 position-relative"
              onClick={() => handleprogress(85, "/cart")}
            >
              <lord-icon
                src="https://cdn.lordicon.com/odavpkmb.json"
                trigger="hover"
                delay="1500"
                style={{ width: "40px", height: "40px" }}
              ></lord-icon>
              <div className="number-things">0</div>
            </div>
            {/* <div
              class="search-mobile ms-3"
              data-bs-target="#staticBackdrop3"
              data-bs-toggle="modal"
            >
              <lord-icon
                src="https://cdn.lordicon.com/unukghxb.json"
                trigger="hover"
                stroke="light"
                style={{width:"40px",height:"40px"}}
              ></lord-icon>
            </div> */}
            {isLoggedIn ? (
              <button className="ms-2 button" onClick={handleLogout}>Log Out</button>
            ) : (
              <>
                <button className="ms-2 button" onClick={handleloginShow}>
                  Sign In
                </button>
                <LoginModal show={loginModal} handleClose={handleloginClose} onLoginSuccess={handleLoginSuccess} />

                <button className="ms-2 button" onClick={handleregisterShow}>
                  Sign Up
                </button>
                <RegisterModal
                  show={registerModal}
                  handleClose={handleregisterClose}
                  openverifyModal={handleverifyShow}
                />
                <VerifyModal
                  show={verifyModal}
                  handleClose={handleverifyClose}
                />
              </>
            )}
            {/* <div class="container23233 ms-3" onclick="myFunction(this)">
              <div class="bar1"></div>
              <div class="bar2"></div>
              <div class="bar3"></div>
            </div> */}
          </div>
        </div>
      </div>
      <div className="bottom-place">
        <div className="categories-dropdown">
          <div className="hamb">
            <div className="hamburger2 m-4">
              <div className="lin1 mb-1"></div>
              <div className="lin2 mb-1"></div>
              <div className="lin1 mb-1"></div>
              <div className="lin2 mb-1"></div>
            </div>
            <div className="text m-4">
              <span>Categories</span>
            </div>
          </div>

          <div className="categories-dropdowner">
            <ul>
              <li>Lorem1</li>
              <li>Lorem1</li>
              <li>Lorem1</li>
              <li>Lorem1</li>
              <li>Lorem1</li>
            </ul>
          </div>
        </div>
        <div className="links">
          <div className="link">
            <ul>
              <li>
                <Link onClick={() => handleprogress(85, "/")}>Home</Link>
              </li>
              <li>
                <Link onClick={() => handleprogress(85, "/shop")}>Shop</Link>
              </li>
              <li>
                <Link onClick={() => handleprogress(85, "/blogs")}>Blogs</Link>
              </li>
              <li>
                <Link onClick={() => handleprogress(85, "/contactus")}>
                  Contact Us
                </Link>
              </li>
              <li>
                <Link onClick={() => handleprogress(85, "/aboutus")}>
                  About Us
                </Link>
              </li>
            </ul>
          </div>
          <div className="call">
            <p>Call Support : 03312231223</p>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
