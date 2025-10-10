import React, { useState } from 'react';
import "./Section1.css"

function Section1() {
  const [activeTab, setActiveTab] = useState('dashboard'); // default active tab

  return (
    <div className="my-account">
      {/* LEFT MENU */}
      <div className="account-left">
        <div
          className="choose-btn"
          id="checkbtn1"
          onClick={() => setActiveTab('dashboard')}
          style={{
            backgroundColor: activeTab === 'dashboard' ? 'green' : '#222222',
          }}
        >
          Dashboard
        </div>

        <div
          className="choose-btn"
          id="checkbtn2"
          onClick={() => setActiveTab('orders')}
          style={{
            backgroundColor: activeTab === 'orders' ? 'green' : '#222222',
          }}
        >
          Orders
        </div>

        <div
          className="choose-btn"
          id="checkbtn3"
          onClick={() => setActiveTab('account')}
          style={{
            backgroundColor: activeTab === 'account' ? 'green' : '#222222',
          }}
        >
          Account Details
        </div>
      </div>

      {/* RIGHT CONTENT AREA */}
      <div className="account-right">
        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="dash1 animate__animated animate__fadeIn" id="dash1">
            <h4>Dashboard</h4>
            <p>
              From your account dashboard, you can easily check & view your recent
              orders, edit your password and account details.
            </p>
          </div>
        )}

        {/* Orders */}
        {activeTab === 'orders' && (
          <div className="dash2 animate__animated animate__fadeIn" id="dash2">
            <h4>Orders</h4>
            <table className="table">
              <thead className="table-secondary">
                <tr>
                  <th scope="col">Order Id</th>
                  <th scope="col">Date</th>
                  <th scope="col">Status</th>
                  <th scope="col">Total</th>
                  <th scope="col">Delivery Date</th>
                  <th scope="col">Cancel</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">1</th>
                  <td>March 15, 2024</td>
                  <td>Completed</td>
                  <td>500</td>
                  <td>March 25, 2024</td>
                  <td className="text-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/drxwpfop.json"
                      trigger="hover"
                      style={{ width: '25px', height: '25px' }}
                    ></lord-icon>
                  </td>
                </tr>
                <tr>
                  <th scope="row">2</th>
                  <td>March 20, 2024</td>
                  <td>Pending</td>
                  <td>1200</td>
                  <td>April 1, 2024</td>
                  <td className="text-center">
                    <lord-icon
                      src="https://cdn.lordicon.com/drxwpfop.json"
                      trigger="hover"
                      style={{ width: '25px', height: '25px' }}
                    ></lord-icon>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Account Details */}
        {activeTab === 'account' && (
          <div className="dash3 animate__animated animate__fadeIn" id="dash3">
            <h4>Account Details</h4>
            <form>
              <div className="h-g">
                <label>Firstname</label>
                <input type="text" />
              </div>
              <div className="h-g">
                <label>Lastname</label>
                <input type="text" />
              </div>
              <div className="h-g">
                <label>Email</label>
                <input type="email" />
              </div>
              <div className="h-g">
                <label>Password</label>
                <input type="password" />
              </div>
              <button className="btn btn-success">Save</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default Section1;
