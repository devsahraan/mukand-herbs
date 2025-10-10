import React, { useState } from 'react';
import './Section2.css';

function Section2() {
  const [activeTab, setActiveTab] = useState('description');

  return (
    <>
      <div className="review-desc11 border m-auto mb-5 pb-5" id="review-desc">
        <div className="review-tabs d-flex gap-3">
          <h5
            id="tab1"
            className={activeTab === 'description' ? 'active-tab' : ''}
            onClick={() => setActiveTab('description')}
          >
            Description
          </h5>
          <h5
            id="tab2"
            className={activeTab === 'reviews' ? 'active-tab' : ''}
            onClick={() => setActiveTab('reviews')}
          >
            Reviews
          </h5>
        </div>

        <hr className="w-90 mb-4" />

        {activeTab === 'description' && (
          <div className="description-w animate__animated animate__fadeIn flex-column">
            <p>
              This is the detailed product description section. Here you can
              provide comprehensive information about the product including
              features, specifications, usage instructions, and benefits.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="review-w flex-column animate__animated animate__fadeIn">
            <div className="review-heading">
              <h5>Add A Review</h5>
            </div>

            <form id="productreviews">
              <div className="review-box mt-4">
                <input type="hidden" name="userid" value="" />
                <input type="hidden" name="prodid" value="1" />
                <label className="mb-2">Your Review</label>
                <textarea name="reviewtext" className="border p-2"></textarea>
                <button className="btn btn-dark mt-3" type="submit">
                  Submit
                </button>
              </div>
            </form>

            <div className="review-found">
              <div className="found-heading">
                <h5 className="mt-3">2 Reviews Found</h5>
              </div>

              <div className="review-boxer border rounded mt-3">
                <div className="review-top">
                  <div>
                    <img
                      src="/user.webp"
                      alt=""
                      className="rounded"
                    />{' '}
                    <strong>John Doe - </strong>
                    <span>March 15, 2024</span>
                  </div>
                </div>
                <div className="review-bottom mt-3">
                  <p>
                    Great product! I've been using it for a week and I'm very
                    satisfied with the quality.
                  </p>
                </div>
              </div>

              <div className="review-boxer border rounded mt-3">
                <div className="review-top">
                  <div>
                    <img
                      src="/user.webp"
                      alt=""
                      className="rounded"
                    />{' '}
                    <strong>Jane Smith - </strong>
                    <span>March 10, 2024</span>
                  </div>
                </div>
                <div className="review-bottom mt-3">
                  <p>
                    Excellent quality and fast delivery. Would definitely
                    recommend this product to others.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Section2;
