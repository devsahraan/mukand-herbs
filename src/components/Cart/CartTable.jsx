import React from 'react'
import "./CartTable.css"

function CartTable() {
  return (
    <div className="container mt-5 table-responsive">
        <table className="table table-bordered ">
            <thead className="">
                <tr className="table-active">
                    <th className="text-center">Delete</th>
                    <th className="text-center">Image</th>
                    <th className="text-center">Product</th>
                    <th className="text-center">Price</th>
                    <th className="text-center">Quantity</th>
                    <th className="text-center">Total</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td className="text-center"><lord-icon src="https://cdn.lordicon.com/drxwpfop.json" trigger="hover" style={{width:"31px",height:"31px"}}>
                        </lord-icon></td>
                    <td className="text-center"><img src="https://mukandherb.netlify.app/images/kalonji2.png" alt="" height="80" /></td>
                    <td className="text-center"><span>Kalonji Seeds</span></td>
                    <td className="text-center"><strong>PKR : 600</strong></td>
                    <td className="text-center"><strong>Quantity : </strong> <input type="number" name="" id="quant" value="1" /></td>
                    <td className="text-center"><strong>PKR : 600</strong></td>

                </tr>
                <tr>
                    <td className="text-center"><lord-icon src="https://cdn.lordicon.com/drxwpfop.json" trigger="hover" style={{width:"31px",height:"31px"}}>
                        </lord-icon></td>
                    <td className="text-center"><img src="https://mukandherb.netlify.app/images/kalonji2.png" alt="" height="80" /></td>
                    <td className="text-center"><span>Kalonji Seeds</span></td>
                    <td className="text-center"><strong>PKR : 600</strong></td>
                    <td className="text-center"><strong>Quantity : </strong> <input type="number" name="" id="quant" value="1" /></td>
                    <td className="text-center"><strong>PKR : 600</strong></td>

                </tr>
                <tr>
                    <td className="text-center"><lord-icon src="https://cdn.lordicon.com/drxwpfop.json" trigger="hover" style={{width:"31px",height:"31px"}}>
                        </lord-icon></td>
                    <td className="text-center"><img src="https://mukandherb.netlify.app/images/kalonji2.png" alt="" height="80"/></td>
                    <td className="text-center"><span>Kalonji Seeds</span></td>
                    <td className="text-center"><strong>PKR : 600</strong></td>
                    <td className="text-center"><strong>Quantity : </strong> <input type="number" name="" id="quant" value="1" /></td>
                    <td className="text-center"><strong>PKR : 600</strong></td>

                </tr>
                <tr>
                    <td colspan="5"></td>


                    <td className="d-flex justify-content-center"><button className="btn btn-dark">Update Cart</button></td>
                </tr>
            </tbody>
        </table>
    </div>
  )
}

export default CartTable;