import React from 'react'
import './Section1.css'

function Section1() {
  return (
    <>
      <div className="blog-container mt-5">
        <div className="blog-left">
          <div className="blog-search">
            <span>SEARCH</span>
            <hr className="mt-2" />
            <input type="text" placeholder="Search..." />
            <button className="btn btn-dark w-50 mt-3">SEARCH</button>
          </div>

          <div className="blog-categ mt-5">
            <span>CATEGORIES</span>
            <hr className="mt-2" />
            <div className="row-categ">
              <span>Category1</span>
              <span>(0)</span>
            </div>
            <div className="row-categ">
              <span>Category1</span>
              <span>(0)</span>
            </div>
            <div className="row-categ">
              <span>Category1</span>
              <span>(0)</span>
            </div>
            <div className="row-categ">
              <span>Category1</span>
              <span>(0)</span>
            </div>
            <div className="row-categ">
              <span>Category1</span>
              <span>(0)</span>
            </div>
            <div className="row-categ">
              <span>Category1</span>
              <span>(0)</span>
            </div>
          </div>

          <div className="recent-posts mt-5">
            <span>RECENT POSTS</span>
            <hr className="mt-2" />
            <div className="post-box">
              <div className="post-box-left">
                <img src="/blog1.webp" alt="" height="50" />
              </div>
              <div className="post-box-right">
                <span className="span">Blog Post</span>
                <span>March 16, 2018</span>
              </div>
            </div>

            <div className="post-box">
              <div className="post-box-left">
                <img src="/blog2.webp" alt="" height="50" />
              </div>
              <div className="post-box-right">
                <span className="span">Blog Post</span>
                <span>March 16, 2018</span>
              </div>
            </div>

            <div className="post-box">
              <div className="post-box-left">
                <img src="/blog2.webp" alt="" height="50" />
              </div>
              <div className="post-box-right">
                <span className="span">Blog Post</span>
                <span>March 16, 2018</span>
              </div>
            </div>

            <div className="post-box">
              <div className="post-box-left">
                <img src="/blog1.webp" alt="" height="50" />
              </div>
              <div className="post-box-right">
                <span className="span">Blog Post</span>
                <span>March 16, 2018</span>
              </div>
            </div>

            <div className="post-box">
              <div className="post-box-left">
                <img src="/blog1.webp" alt="" height="50" />
              </div>
              <div className="post-box-right">
                <span className="span">Blog Post</span>
                <span>March 16, 2018</span>
              </div>
            </div>
          </div>
        </div>

        <div className="blog-right">
          <div className="blog-container-box">
            <div className="blog-container-left">
              <img src="/blog1.webp" alt="" />
            </div>
            <div className="blog-container-right">
              <div className="blog-heading">
                <h4>Lorem ipsum dolor</h4>
              </div>
              <div className="owener">
                <span>
                  By <span className="greeen">Admin</span> / Date{" "}
                  <span className="greeen">July 16,2023</span> / Category :{" "}
                  <span className="greeen">Ecommerce</span>
                </span>
              </div>
              <div className="blog-desc">
                <span>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit
                  incidunt voluptates officia error pariatur aliquam, harum
                  nostrum eum repellendus!
                </span>
              </div>

              <div className="read-more-btn mt-4">
                <button className="btn btn-dark rounded">Read More</button>
              </div>
            </div>
          </div>

          <div className="blog-container-box">
            <div className="blog-container-left">
              <img src="/blog2.webp" alt="" />
            </div>
            <div className="blog-container-right">
              <div className="blog-heading">
                <h4>Lorem ipsum dolor</h4>
              </div>
              <div className="owener">
                <span>
                  By <span className="greeen">Admin</span> / Date{" "}
                  <span className="greeen">July 16,2023</span> / Category :{" "}
                  <span className="greeen">Ecommerce</span>
                </span>
              </div>
              <div className="blog-desc">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit
                incidunt voluptates officia error pariatur aliquam, harum
                nostrum eum repellendus!
              </div>

              <div className="read-more-btn mt-4">
                <button className="btn btn-dark rounded">Read More</button>
              </div>
            </div>
          </div>

          <div className="blog-container-box">
            <div className="blog-container-left">
              <img src="/blog3.webp" alt="" />
            </div>
            <div className="blog-container-right">
              <div className="blog-heading">
                <h4>Lorem ipsum dolor</h4>
              </div>
              <div className="owener">
                <span>
                  By <span className="greeen">Admin</span> / Date{" "}
                  <span className="greeen">July 16,2023</span> / Category :{" "}
                  <span className="greeen">Ecommerce</span>
                </span>
              </div>
              <div className="blog-desc">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit
                incidunt voluptates officia error pariatur aliquam, harum
                nostrum eum repellendus!
              </div>

              <div className="read-more-btn mt-4">
                <button className="btn btn-dark rounded">Read More</button>
              </div>
            </div>
          </div>

          <div className="blog-container-box">
            <div className="blog-container-left">
              <img src="/blog4.webp" alt="" />
            </div>
            <div className="blog-container-right">
              <div className="blog-heading">
                <h4>Lorem ipsum dolor</h4>
              </div>
              <div className="owener">
                <span>
                  By <span className="greeen">Admin</span> / Date{" "}
                  <span className="greeen">July 16,2023</span> / Category :{" "}
                  <span className="greeen">Ecommerce</span>
                </span>
              </div>
              <div className="blog-desc">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit
                incidunt voluptates officia error pariatur aliquam, harum
                nostrum eum repellendus!
              </div>

              <div className="read-more-btn mt-4">
                <button className="btn btn-dark rounded">Read More</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Section1
