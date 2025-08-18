import React, { useEffect } from "react";
import "./Section5.css";
import Swiper from 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.mjs'

function Section5() {
  useEffect(() => {
  var swiper = new Swiper(".anothers", {
  slidesPerView: 3,
  spaceBetween: 30,
  grabCursor: true,
  pagination: {
      el: ".swiper-pagination",
      clickable: true,
      dynamicBullets: true,
  },
  navigation: {
      nextEl: "#rightbtn1",
      prevEl: "#leftbtn1",
  },

  breakpoints: {
      0: {
          slidesPerView: 1,
      },
      620: {
          slidesPerView: 2,
      },
      1009: {
          slidesPerView: 3,
      },
  },
});

  
}, []);

  return (
    <>
      <div className="heading">
        <h1>Our Latest Blogs</h1>
        <div className="vertical-line"></div>
      </div>
      <div className="slider-102">
        <div className="container233 swiper swiper-container-1">
          <div className="slide-container anothers swiper-initialized swiper-horizontal swiper-pointer-events swiper-backface-hidden">
            <div
              className="card-wrapper swiper-wrapper"
              // style={{
              //   cursor: "grab",
              //   transform: "translate3d(-1701px, 0px, 0px)",
              //   transitionDuration: "0ms",
              // }}
              id="swiper-wrapper-73764da677f75c97"
              aria-live="polite"
            >
              <article
                className="blog-box swiper-slide swiper-slide-duplicate swiper-slide-duplicate-active"
                data-swiper-slide-index="0"
                role="group"
                aria-label="1 / 3"
                style={{ width: "537px", marginRight: "30px" }}
              >
                <div className="blog-image">
                  <img
                    src="https://mukandherb.netlify.app/images/blog1.webp"
                    alt=""
                    height="100%"
                    width="100%"
                  />
                </div>

                <div className="blog-title-date">
                  <h6>
                    Lorem ipsum Lorem ipsum dolor sit amet consectetur
                    adipisicing.
                  </h6>
                  <span>
                    By <span>Admin/July 16,2021</span>
                  </span>
                </div>

                <div className="blog-desc">
                  <p id="blog-text">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                    Inventore nisi explicabo asperiores expedita tempora. Quo.
                  </p>
                </div>

                <div className="blog-open">
                  <button className="read-now">Continue Reading</button>
                  <span>
                    <i
                      className="fa-regular fa-comment fa-lg"
                      style={{ color: "#000000" }}
                    ></i>{" "}
                    0
                  </span>
                </div>
              </article>

              <article
                className="blog-box swiper-slide swiper-slide-duplicate swiper-slide-duplicate-next"
                data-swiper-slide-index="1"
                role="group"
                aria-label="2 / 3"
                style={{ width: "537px", marginRight: "30px" }}
              >
                <div className="blog-image">
                  <img
                    src="https://mukandherb.netlify.app/images/blog2.webp"
                    alt=""
                    height="100%"
                    width="100%"
                  />
                </div>

                <div className="blog-title-date">
                  <h6>
                    Lorem ipsum Lorem ipsum dolor sit amet consectetur
                    adipisicing.
                  </h6>
                  <span>
                    By <span>Admin/July 16,2021</span>
                  </span>
                </div>

                <div className="blog-desc">
                  <p id="blog-text">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                    Inventore nisi explicabo asperiores expedita tempora. Quo.
                  </p>
                </div>
                <div className="blog-open">
                  <button className="read-now">Continue Reading</button>
                  <span>
                    <i
                      className="fa-regular fa-comment fa-lg"
                      style={{ color: "#000000" }}
                    ></i>{" "}
                    0
                  </span>
                </div>
              </article>

              <article
                className="blog-box swiper-slide swiper-slide-duplicate swiper-slide-prev"
                data-swiper-slide-index="2"
                role="group"
                aria-label="3 / 3"
                style={{ width: "537px", marginRight: "30px" }}
              >
                <div className="blog-image">
                  <img
                    src="https://mukandherb.netlify.app/images/blog3.webp"
                    alt=""
                    height="100%"
                    width="100%"
                  />
                </div>

                <div className="blog-title-date">
                  <h6>
                    Lorem ipsum Lorem ipsum dolor sit amet consectetur
                    adipisicing.
                  </h6>
                  <span>
                    By <span>Admin/July 16,2021</span>
                  </span>
                </div>

                <div className="blog-desc">
                  <p id="blog-text">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                    Inventore nisi explicabo asperiores expedita tempora. Quo.
                  </p>
                </div>
                <div className="blog-open">
                  <button className="read-now">Continue Reading</button>
                  <span>
                    <i
                      className="fa-regular fa-comment fa-lg"
                      style={{ color: "#000000" }}
                    ></i>{" "}
                    0
                  </span>
                </div>
              </article>

              <article
                className="blog-box swiper-slide swiper-slide-active"
                data-swiper-slide-index="0"
                role="group"
                aria-label="1 / 3"
                style={{ width: "537px", marginRight: "30px" }}
              >
                <div className="blog-image">
                  <img
                    src="https://mukandherb.netlify.app/images/blog3.webp"
                    alt=""
                    height="100%"
                    width="100%"
                  />
                </div>

                <div className="blog-title-date">
                  <h6>
                    Lorem ipsum Lorem ipsum dolor sit amet consectetur
                    adipisicing.
                  </h6>
                  <span>
                    By <span>Admin/July 16,2021</span>
                  </span>
                </div>

                <div className="blog-desc">
                  <p id="blog-text">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                    Inventore nisi explicabo asperiores expedita tempora. Quo.
                  </p>
                </div>

                <div className="blog-open">
                  <button className="read-now">Continue Reading</button>
                  <span>
                    <i
                      className="fa-regular fa-comment fa-lg"
                      style={{ color: "#000000" }}
                    ></i>{" "}
                    0
                  </span>
                </div>
              </article>

              <article
                className="blog-box swiper-slide swiper-slide-next"
                data-swiper-slide-index="1"
                role="group"
                aria-label="2 / 3"
                style={{ width: "537px", marginRight: "30px" }}
              >
                <div className="blog-image">
                  <img
                    src="https://mukandherb.netlify.app/images/blog3.webp"
                    alt=""
                    height="100%"
                    width="100%"
                  />
                </div>

                <div className="blog-title-date">
                  <h6>
                    Lorem ipsum Lorem ipsum dolor sit amet consectetur
                    adipisicing.
                  </h6>
                  <span>
                    By <span>Admin/July 16,2021</span>
                  </span>
                </div>

                <div className="blog-desc">
                  <p id="blog-text">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                    Inventore nisi explicabo asperiores expedita tempora. Quo.
                  </p>
                </div>
                <div className="blog-open">
                  <button className="read-now">Continue Reading</button>
                  <span>
                    <i
                      className="fa-regular fa-comment fa-lg"
                      style={{ color: "#000000" }}
                    ></i>{" "}
                    0
                  </span>
                </div>
              </article>

              <article
                className="blog-box swiper-slide swiper-slide-duplicate-prev"
                data-swiper-slide-index="2"
                role="group"
                aria-label="3 / 3"
                style={{ width: "537px", marginRight: "30px" }}
              >
                <div className="blog-image">
                  <img
                    src="https://mukandherb.netlify.app/images/blog3.webp"
                    alt=""
                    height="100%"
                    width="100%"
                  />
                </div>

                <div className="blog-title-date">
                  <h6>
                    Lorem ipsum Lorem ipsum dolor sit amet consectetur
                    adipisicing.
                  </h6>
                  <span>
                    By <span>Admin/July 16,2021</span>
                  </span>
                </div>

                <div className="blog-desc">
                  <p id="blog-text">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                    Inventore nisi explicabo asperiores expedita tempora. Quo.
                  </p>
                </div>
                <div className="blog-open">
                  <button className="read-now">Continue Reading</button>
                  <span>
                    <i
                      className="fa-regular fa-comment fa-lg"
                      style={{ color: "#000000" }}
                    ></i>{" "}
                    0
                  </span>
                </div>
              </article>

              <article
                className="blog-box swiper-slide swiper-slide-duplicate swiper-slide-duplicate-active"
                data-swiper-slide-index="0"
                role="group"
                aria-label="1 / 3"
                style={{ width: "537px", marginRight: "30px" }}
              >
                <div className="blog-image">
                  <img
                    src="https://mukandherb.netlify.app/images/blog3.webp"
                    alt=""
                    height="100%"
                    width="100%"
                  />
                </div>

                <div className="blog-title-date">
                  <h6>
                    Lorem ipsum Lorem ipsum dolor sit amet consectetur
                    adipisicing.
                  </h6>
                  <span>
                    By <span>Admin/July 16,2021</span>
                  </span>
                </div>

                <div className="blog-desc">
                  <p id="blog-text">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                    Inventore nisi explicabo asperiores expedita tempora. Quo.
                  </p>
                </div>

                <div className="blog-open">
                  <button className="read-now">Continue Reading</button>
                  <span>
                    <i
                      className="fa-regular fa-comment fa-lg"
                      style={{ color: "#000000" }}
                    ></i>{" "}
                    0
                  </span>
                </div>
              </article>

              <article
                className="blog-box swiper-slide swiper-slide-duplicate swiper-slide-duplicate-next"
                data-swiper-slide-index="1"
                role="group"
                aria-label="2 / 3"
                style={{ width: "537px", marginRight: "30px" }}
              >
                <div className="blog-image">
                  <img
                    src="https://mukandherb.netlify.app/images/blog3.webp"
                    alt=""
                    height="100%"
                    width="100%"
                  />
                </div>

                <div className="blog-title-date">
                  <h6>
                    Lorem ipsum Lorem ipsum dolor sit amet consectetur
                    adipisicing.
                  </h6>
                  <span>
                    By <span>Admin/July 16,2021</span>
                  </span>
                </div>

                <div className="blog-desc">
                  <p id="blog-text">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                    Inventore nisi explicabo asperiores expedita tempora. Quo.
                  </p>
                </div>
                <div className="blog-open">
                  <button className="read-now">Continue Reading</button>
                  <span>
                    <i
                      className="fa-regular fa-comment fa-lg"
                      style={{ color: "#000000" }}
                    ></i>{" "}
                    0
                  </span>
                </div>
              </article>

              <article
                className="blog-box swiper-slide swiper-slide-duplicate"
                data-swiper-slide-index="2"
                role="group"
                aria-label="3 / 3"
                style={{ width: "537px", marginRight: "30px" }}
              >
                <div className="blog-image">
                  <img
                    src="https://mukandherb.netlify.app/images/blog3.webp"
                    alt=""
                    height="100%"
                    width="100%"
                  />
                </div>

                <div className="blog-title-date">
                  <h6>
                    Lorem ipsum Lorem ipsum dolor sit amet consectetur
                    adipisicing.
                  </h6>
                  <span>
                    By <span>Admin/July 16,2021</span>
                  </span>
                </div>

                <div className="blog-desc">
                  <p id="blog-text">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                    Inventore nisi explicabo asperiores expedita tempora. Quo.
                  </p>
                </div>
                <div className="blog-open">
                  <button className="read-now">Continue Reading</button>
                  <span>
                    <i
                      className="fa-regular fa-comment fa-lg"
                      style={{ color: "#000000" }}
                    ></i>{" "}
                    0
                  </span>
                </div>
              </article>
            </div>

            <span
              className="swiper-notification"
              aria-live="assertive"
              aria-atomic="true"
            ></span>
            <div className="swiper-pagination"></div>
          </div>
          <div
            className="swiper-button-next swiper-navBtn sw-bt2"
            id="rightbtn1" // changed from leftbtn1
            style={{ margin: "30px -29px" }}
            tabIndex="0"
            role="button"
            aria-label="Next slide"
            aria-controls="swiper-wrapper-73764da677f75c97"
          ></div>
          <div
            className="swiper-button-prev swiper-navBtn sw-bt2"
            id="leftbtn1" // changed from rightbtn1
            style={{ margin: "30px -29px" }}
            tabIndex="0"
            role="button"
            aria-label="Previous slide"
            aria-controls="swiper-wrapper-73764da677f75c97"
          ></div>
        </div>
      </div>
    </>
  );
}

export default Section5;
