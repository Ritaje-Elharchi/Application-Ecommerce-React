import React from "react";

import { useSelector } from "react-redux";

import { Link } from "react-router-dom";

function Orders() {

    const orders = useSelector(state => state.orders);

    return (

        <div className="container mt-5">

            <h2>My Orders</h2>

            <table className="table table-bordered">

                <thead>

                    <tr>
                        <th>Order Number</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {orders.map(order => (

                        <tr key={order.id}>

                            <td>{order.id}</td>

                            <td>{order.date}</td>

                            <td>{order.total.toFixed(2)} $</td>

                            <td>
                                <Link
                                    to={`/order/${order.id}`}
                                    className="btn btn-primary"
                                >
                                    Details
                                </Link>
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

            {orders.length === 0 && <p>No orders yet.</p>}

        </div>
    );
}

export default Orders;