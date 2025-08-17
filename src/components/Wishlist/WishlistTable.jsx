import React from 'react'
import "./WishlistTable.css"

function WishlistTable() {
  return (
    <div className="container mt-5 table-responsive">
        <table className="table table-bordered ">
            <thead className="">
                <tr className="table-active">
                    <th className="text-center">Delete</th>
                    <th className="text-center">Image</th>
                    <th className="text-center">Product</th>
                    <th className="text-center">Price</th>
                    <th className="text-center">Stock Status</th>
                    <th className="text-center">Action</th>
                </tr>
            </thead>
            <tbody>
               
                <tr>
                    <td className="text-center"><lord-icon src="https://cdn.lordicon.com/drxwpfop.json" trigger="hover" style={{width:"31px",height:"31px"}}>
                        </lord-icon></td>
                    <td className="text-center"><img src="https://mukandherb.netlify.app/images/kalonji2.png" alt="" height="80"/></td>
                    <td className="text-center"><span>Kalonji Seeds</span></td>
                    <td className="text-center"><strong>PKR : 600</strong></td>
                    <td className="text-center">In Stock</td>
                    <td className="text-center"><button className='btn btn-success'>Add To Cart</button></td>

                </tr>
                
            </tbody>
        </table>
    </div>
  )
}

export default WishlistTable;