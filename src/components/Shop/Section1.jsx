import React from 'react'
import './Section1.css'

function Section1() {
  return (
    <div className="container21 border mt-5 d-flex justify-content-spacebetween sort-box">
        <div className="left-sort ">
             
            <div className="select-wrapper">
            <select name="" className="select-sort" id="sortSelect"  style={{width: "220px"}}>
                <option value="">Sort by price : low to high</option>
                <option value="">Sort by price : high to low</option>
                <option value="">Product Name : A-Z</option>
            </select>
            </div>
        </div>

        <div className="right-sort">
            <span>Showing 1–9 of 21 results</span>
        </div>
    </div>
  )
}

export default Section1