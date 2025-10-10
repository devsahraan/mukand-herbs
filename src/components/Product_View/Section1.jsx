import React from 'react';
import './Section1.css';

function Section1() {
  // Temporary click handlers to prevent errors (since React doesn’t use inline onclick)
  const handleImage = () => {
    console.log('Image 1 clicked');
  };

  const handleImage2 = () => {
    console.log('Image 2 clicked');
  };

  return (
    <>
      <div className="product-detail-box mt-5 mb-5 m-auto">
        <div className="product-detail-left">
          <div className="prod-images-all border">
            <img
              src="../images/pr2.jpg"
              alt=""
              id="img1"
              className="animate__animated animate__fadeIn"
            />
            <img
              src="../images/pr3.jpg"
              alt=""
              id="img2"
              className="hidden12 animate__animated animate__fadeIn"
            />
          </div>

          <div className="image-changer">
            <div
              className="imagechangebox border"
              id="clickimg1"
              onClick={handleImage}
            >
              <img src="../images/pr2.jpg" alt="" />
            </div>
            <div
              className="imagechangebox border"
              id="clickimg2"
              onClick={handleImage2}
            >
              <img src="../images/pr3.jpg" alt="" />
            </div>
          </div>
        </div>

        <div className="product-detail-right ms-4">
          <div className="product-name mt-3 mb-3">
            <h5>Product Name</h5>
          </div>

          <div className="product-reviews mb-3">
            <span>(5) Customer Reviews</span>
          </div>

          <div className="product-desc text-secondary">
            <span>
              This is a sample product description. It provides details about
              the product features, benefits, and specifications.
            </span>
          </div>

          <hr />

          <form className="addtocart">
            <div className="quantity mb-3">
              <label>Quantity</label>
              <input type="hidden" value="1" name="productid" />
              <input type="hidden" value="Product Name" name="productname" />
              <input type="hidden" value="500" name="productprice" />
              <input type="number" min="1" max="10" defaultValue="1" name="quantity" />
              <button className="ms-4" type="submit">
                Add To Cart{' '}
                <span
                  id="spinner2"
                  className="spinner-border text-light spinner-border-sm d-none"
                  role="status"
                  aria-hidden="true"
                ></span>
              </button>
            </div>
          </form>

          <form className="addtowishlist">
            <div className="addtowish mb-3">
              <input type="hidden" value="1" name="productid" />
              <input type="hidden" value="Product Name" name="productname" />
              <input type="hidden" value="500" name="productprice" />
              <input type="hidden" name="quantity" value="1" />
              <button className="btn">
                <span>+ Add To Wishlist</span>
              </button>
            </div>
          </form>

          <div className="category">
            <strong>Category : </strong>
            <span>Herbs</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default Section1;
