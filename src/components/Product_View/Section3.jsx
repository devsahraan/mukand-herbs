import React, { useEffect } from 'react'
import './Section3.css';
import Swiper from 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.mjs'


function Section3() {

    useEffect(() => {
        var swiper = new Swiper(".anotherssss", {
    slidesPerView: 4,
    spaceBetween: 30,
    sliderPerGroup: 4,
    loop: true,
    centerSlide: "true",
    fade: "true",
    grabCursor: "true",
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
        dynamicBullets: true,
    },
    navigation: {
        nextEl: "#leftbtn1",
        prevEl: "#rightbtn1",
    },
  
    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        620: {
            slidesPerView: 2,
        },
        1009: {
            slidesPerView: 4,
        },
    },
  });;
  
    } , [])
  return (
    <>
      <div className="related-product">
        <h2>Related Products</h2>
      </div>

      <div className="slider-103">
        <div className="container23 swiper swiper-container-3">
          <div className="slide-container anotherssss">
            <div className="card-wrapper swiper-wrapper">
              
              <article className="product-box swiper-slide">
                <div className="product-image">
                  <img src="../images/pr2.jpg" alt="" height="100%" width="100%" />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}>
                    </lord-icon>
                  </button>

                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}>
                    </lord-icon>
                  </button>

                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}>
                    </lord-icon>
                  </button>
                </div>
              </article>

              <article className="product-box swiper-slide">
                <div className="product-image">
                  <img src="../images/pr4.jpg" alt="" height="100%" width="100%" />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}>
                    </lord-icon>
                  </button>

                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}>
                    </lord-icon>
                  </button>

                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}>
                    </lord-icon>
                  </button>
                </div>
              </article>

              <article className="product-box swiper-slide">
                <div className="product-image">
                  <img src="../images/pr5.jpg" alt="" height="100%" width="100%" />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}>
                    </lord-icon>
                  </button>

                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}>
                    </lord-icon>
                  </button>

                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}>
                    </lord-icon>
                  </button>
                </div>
              </article>

              <article className="product-box swiper-slide">
                <div className="product-image">
                  <img src="../images/kalonji.jpg" alt="" height="100%" width="100%" />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}>
                    </lord-icon>
                  </button>

                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}>
                    </lord-icon>
                  </button>

                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}>
                    </lord-icon>
                  </button>
                </div>
              </article>

              <article className="product-box swiper-slide">
                <div className="product-image">
                  <img src="../images/kalonji.jpg" alt="" height="100%" width="100%" />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}>
                    </lord-icon>
                  </button>

                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}>
                    </lord-icon>
                  </button>

                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}>
                    </lord-icon>
                  </button>
                </div>
              </article>
            </div>
          </div>

          <div className="swiper-button-next swiper-navBtn sw-bt2" id="leftbtn1" style={{ margin: "0px -29px" }}></div>
          <div className="swiper-button-prev swiper-navBtn sw-bt2" id="rightbtn1" style={{ margin: "0px -29px" }}></div>
          <div className="swiper-pagination"></div>
        </div>
      </div>
    </>
  )
}

export default Section3
