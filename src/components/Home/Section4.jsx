import React, { useEffect } from "react";
import "./Section4.css";
import Swiper from 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.mjs'
import useProgressbar from "../../hooks/useProgress";


function Section4({setProgress}) {

  const handleprogress = useProgressbar({setProgress})

  
 useEffect(() => {
    // First slider
    new Swiper(".anotherss1", {
      slidesPerView: 4,
      spaceBetween: 30,
      grabCursor: true,
      pagination: { clickable: true , el: ".swiper-pagination2", dynamicbullets: true },
      navigation: {
        nextEl: "#rightbtn",
        prevEl: "#leftbtn",
      },
      breakpoints: {
        0: { slidesPerView: 1 },
        620: { slidesPerView: 2 },
        1009: { slidesPerView: 4 },
      },
    });

    // Second slider
    new Swiper(".anotherss2", {
      slidesPerView: 4,
      spaceBetween: 30,
      grabCursor: true,
      pagination: { clickable: true , el: ".swiper-pagination2", dynamicbullets: true },
      navigation: {
        nextEl: "#rightbtn",
        prevEl: "#leftbtn",
      },
      breakpoints: {
        0: { slidesPerView: 1 },
        620: { slidesPerView: 2 },
        1009: { slidesPerView: 4 },
      },
    });
  }, []);
  return (
    <>
      <div className="heading">
        <h1>Our Products</h1>
        <div className="vertical-line"></div>
      </div>

      <div
        className="slider-101 aos-init"
        data-aos="fade-in"
        data-aos-duration="1000"
      >
        {/* First Slider */}
        <div className="container23 swiper swiper-container-1">
          <div className="slide-container anotherss1 swiper-initialized swiper-horizontal swiper-pointer-events">
            <div
              className="card-wrapper swiper-wrapper"
              id="swiper-wrapper-b194cc4625e12103d"
              aria-live="polite"
              // style={{
              //   cursor: "grab",
              //   transform: "translate3d(-1701px, 0px, 0px)",
              //   transitionDuration: "0ms",
              // }}
            >
              {/* Slide 1 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate swiper-slide-duplicate-next"
                role="group"
                aria-label="2 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="1"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 600</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button  className="btn btn-w-h main-btn rounded-circle d-flex align-items-center" onClick={()=>handleprogress(85,"/product-details")}>
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 2 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate"
                role="group"
                aria-label="3 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="2"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 3 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate"
                role="group"
                aria-label="4 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="3"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 4 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate swiper-slide-prev"
                role="group"
                aria-label="5 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="4"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 5 */}
              <article
                className="product-box swiper-slide swiper-slide-active"
                role="group"
                aria-label="1 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="0"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 6 */}
              <article
                className="product-box swiper-slide swiper-slide-next"
                role="group"
                aria-label="2 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="1"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 7 */}
              <article
                className="product-box swiper-slide"
                role="group"
                aria-label="3 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="2"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 8 */}
              <article
                className="product-box swiper-slide"
                role="group"
                aria-label="4 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="3"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 9 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate-prev"
                role="group"
                aria-label="5 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="4"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 10 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate swiper-slide-duplicate-active"
                role="group"
                aria-label="1 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="0"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 11 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate swiper-slide-duplicate-next"
                role="group"
                aria-label="2 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="1"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 12 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate"
                role="group"
                aria-label="3 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="2"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 13 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate"
                role="group"
                aria-label="4 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="3"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>
            </div>

            <span
              className="swiper-notification"
              aria-live="assertive"
              aria-atomic="true"
            ></span>
          </div>

          <div
            className="swiper-button-next swiper-navBtn sw-bt1"
            id="rightbtn"
            style={{ margin: "30px -29px" }}
            tabIndex={0}
            role="button"
            aria-label="Next slide"
            aria-controls="swiper-wrapper-b263a87fdfab9ad5"
          />
          <div
            className="swiper-button-prev swiper-navBtn sw-bt1"
            id="leftbtn"
            style={{ margin: "30px -29px" }}
            tabIndex={0}
            role="button"
            aria-label="Previous slide"
            aria-controls="swiper-wrapper-b263a87fdfab9ad5"
          />
        </div>

        {/* Second Slider */}
        <div className="container23 swiper">
          <div className="slide-container anotherss2 swiper-initialized swiper-horizontal swiper-pointer-events">
            <div
              className="card-wrapper swiper-wrapper"
              id="swiper-wrapper-436c2b5a3e163551"
              aria-live="polite"
              // style={{
              //   cursor: "grab",
              //   transform: "translate3d(-1701px, 0px, 0px)",
              //   transitionDuration: "0ms",
              // }}
            >
              {/* Slide 1 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate swiper-slide-duplicate-next"
                role="group"
                aria-label="2 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="1"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 2 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate"
                role="group"
                aria-label="3 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="2"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 3 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate"
                role="group"
                aria-label="4 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="3"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 4 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate swiper-slide-prev"
                role="group"
                aria-label="5 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="4"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 5 */}
              <article
                className="product-box swiper-slide swiper-slide-active"
                role="group"
                aria-label="1 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="0"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 6 */}
              <article
                className="product-box swiper-slide swiper-slide-next"
                role="group"
                aria-label="2 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="1"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 7 */}
              <article
                className="product-box swiper-slide"
                role="group"
                aria-label="3 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="2"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 8 */}
              <article
                className="product-box swiper-slide"
                role="group"
                aria-label="4 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="3"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 9 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate-prev"
                role="group"
                aria-label="5 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="4"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 10 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate swiper-slide-duplicate-active"
                role="group"
                aria-label="1 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="0"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 11 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate swiper-slide-duplicate-next"
                role="group"
                aria-label="2 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="1"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 12 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate"
                role="group"
                aria-label="3 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="2"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>

              {/* Slide 13 */}
              <article
                className="product-box swiper-slide swiper-slide-duplicate"
                role="group"
                aria-label="4 / 5"
                style={{ width: "395.25px", marginRight: "30px" }}
                data-swiper-slide-index="3"
              >
                <div className="product-image">
                  <img
                    src="/kalonji.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="prod-name-price">
                  <span>Kalonji Seeds</span>
                  <span>PKR : 500</span>
                </div>
                <div className="prod-desc">
                  <p>
                    Kalonji seeds, also called black cumin, are small and
                    flavorful. They're often used in...
                  </p>
                </div>
                <div className="add-to-cart d-flex justify-content-between">
                  <button className="btn btn-w-h rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/jjoolpwc.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/odavpkmb.json"
                      trigger="hover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  </button>
                  <button className="btn btn-w-h main-btn rounded-circle d-flex align-items-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/vfczflna.json"
                      trigger="hover"
                      style={{ width: "40px", height: "40px" }}
                    />
                  </button>
                </div>
              </article>
            </div>

            <div className="swiper-pagination2"></div>
            <span
              className="swiper-notification"
              aria-live="assertive"
              aria-atomic="true"
            ></span>
          </div>


        </div>
      </div>
    </>
  );
}

export default Section4;
