import React from "react";

import { useParams } from "react-router-dom";

import { useSelector } from "react-redux";

function OrderDetails() {

    const { id } = useParams();

    const order = useSelector(state =>
        state.orders.find(o => o.id === Number(id))
    );

    if (!order) {
        return <h3 className="text-center mt-5">Order not found</h3>;
    }

    return (

        <div className="container mt-5">

            <h2>Order Details</h2>

            <p>Order Number: {order.id}</p>

            <p>Date: {order.date}</p>

            <h4>Customer Information</h4>

            <p>Name: {order.customer.nom} {order.customer.prenom}</p>

            <p>Address: {order.customer.adresse}</p>

            <p>City: {order.customer.ville}</p>

            <p>Phone: {order.customer.telephone}</p>

            <p>Email: {order.customer.email}</p>

            <h4>Products</h4>

            <table className="table table-bordered">

                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                    </tr>
                </thead>

                <tbody>

                    {order.products.map(p => (

                        <tr key={p.id}>

                            <td>{p.title}</td>

                            <td>{p.price} $</td>

                            <td>{p.quantity}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

            <h4>Total: {order.total.toFixed(2)} $</h4>

        </div>
    );
}

export default OrderDetails;