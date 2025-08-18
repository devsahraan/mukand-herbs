import React, { useEffect } from "react";
import Swiper from "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.mjs";
import "./Section6.css";

function Section6() {
  useEffect(() => {
    var swiper = new Swiper(".userReviews", {
      slidesPerView: 1,
      loop: false,
      grabCursor: true,

      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
  }, []);
  return (
    <>
      <div className="heading">
        <h1>What Our Customers Says ?</h1>
        <div className="vertical-line"></div>
      </div>

      <div class="swiper mySwiper userReviews">
        <div class="swiper-wrapper">
          <div class="swiper-slide">
            <div className="box-review">
              <div className="center-review">
                <div className="user-image">
                  <img src="/userpic.png" alt="" />
                </div>
                <div className="review-desc">
                  <p>
                    “ Perfect Themes and the best of all that you have many
                    options to choose! Best Support team ever!Very fast
                    responding and experts on their fields! Thank you very much!
                    ”
                  </p>
                </div>
                <div className="rating">
                  <div class="rating" aria-label="5 out of 5 stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
         <div class="swiper-slide">
            <div className="box-review">
              <div className="center-review">
                <div className="user-image">
                  <img src="/userpic.png" alt="" />
                </div>
                <div className="review-desc">
                  <p>
                    “ Perfect Themes and the best of all that you have many
                    options to choose! Best Support team ever!Very fast
                    responding and experts on their fields! Thank you very much!
                    ”
                  </p>
                </div>
                <div className="rating">
                  <div class="rating" aria-label="5 out of 5 stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="swiper-slide">
            <div className="box-review">
              <div className="center-review">
                <div className="user-image">
                  <img src="/userpic.png" alt="" />
                </div>
                <div className="review-desc">
                  <p>
                    “ Perfect Themes and the best of all that you have many
                    options to choose! Best Support team ever!Very fast
                    responding and experts on their fields! Thank you very much!
                    ”
                  </p>
                </div>
                <div className="rating">
                  <div class="rating" aria-label="5 out of 5 stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="swiper-slide">
            <div className="box-review">
              <div className="center-review">
                <div className="user-image">
                  <img src="/userpic.png" alt="" />
                </div>
                <div className="review-desc">
                  <p>
                    “ Perfect Themes and the best of all that you have many
                    options to choose! Best Support team ever!Very fast
                    responding and experts on their fields! Thank you very much!
                    ”
                  </p>
                </div>
                <div className="rating">
                  <div class="rating" aria-label="5 out of 5 stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="swiper-slide">
            <div className="box-review">
              <div className="center-review">
                <div className="user-image">
                  <img src="/userpic.png" alt="" />
                </div>
                <div className="review-desc">
                  <p>
                    “ Perfect Themes and the best of all that you have many
                    options to choose! Best Support team ever!Very fast
                    responding and experts on their fields! Thank you very much!
                    ”
                  </p>
                </div>
                <div className="rating">
                  <div class="rating" aria-label="5 out of 5 stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="swiper-slide">
            <div className="box-review">
              <div className="center-review">
                <div className="user-image">
                  <img src="/userpic.png" alt="" />
                </div>
                <div className="review-desc">
                  <p>
                    “ Perfect Themes and the best of all that you have many
                    options to choose! Best Support team ever!Very fast
                    responding and experts on their fields! Thank you very much!
                    ”
                  </p>
                </div>
                <div className="rating">
                  <div class="rating" aria-label="5 out of 5 stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="swiper-button-next swiper-navBtn "></div>
        <div class="swiper-button-prev swiper-navBtn "></div>
      </div>
    </>
  );
}

export default Section6;
