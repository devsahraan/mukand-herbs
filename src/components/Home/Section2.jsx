import React from 'react'
import "./Section2.css"

function Section2() {
  return (
    <div className="section-02 aos-init aos-animate" data-aos="fade-in" data-aos-duration="1000">
    <div className="hover-box">
        <img src="/banner1.webp" alt="" className="img1"/>
        <div className="content">
            <p>Big Sale Products</p>
            <h6 className="line12">Plant </h6><h6 className="line12"> For Interior</h6>
            

            <button>Shop Now</button>
        </div>
    </div>
    <div className="hover-box">
        <img src="/banner2.webp" alt="" className="img2"/>
        <div className="content">
            <p>Top Products</p>
            <h6 className="line12">Plant </h6><h6 className="line12"> For Healthy</h6>
            

            <button>Shop Now</button>
        </div>
    </div>
</div>
  )
}

export default Section2
