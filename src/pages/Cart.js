import React from "react";

import { useSelector, useDispatch } from "react-redux";

import {removeFromCart,updateQuantity,addOrder} from "../redux/actions";

import { useNavigate } from "react-router-dom";

function Cart() {

    const cart = useSelector(state => state.cart);

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const total = cart.reduce(
        (sum, p) => sum + p.price * p.quantity,
        0
    );

    const totalProducts = cart.reduce(
        (sum, p) => sum + p.quantity,
        0
    );

    const handleOrder = (e) => {

        e.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const order = {
            id: Date.now(),
            date: new Date().toLocaleDateString(),
            customer: {
                nom: e.target.nom.value,
                prenom: e.target.prenom.value,
                adresse: e.target.adresse.value,
                ville: e.target.ville.value,
                telephone: e.target.telephone.value,
                email: e.target.email.value
            },
            products: [...cart],
            total: total
        };

        dispatch(addOrder(order));

        cart.forEach(p => dispatch(removeFromCart(p.id)));

        alert("Order placed successfully!");

        navigate("/orders");
    };

    return (

        <div className="container mt-5">

            <h2>My Cart 🛒</h2>

            {cart.map(product => (

                <div className="card p-3 mb-3" key={product.id}>

                    <h5>{product.title}</h5>

                    <p>Price: {product.price} $</p>

                    <p>Quantity: {product.quantity}</p>

                    <button
                        className="btn btn-secondary mb-2"
                        onClick={() =>
                            dispatch(updateQuantity(
                                product.id,
                                product.quantity + 1
                            ))
                        }
                    >
                        +
                    </button>

                    <button
                        className="btn btn-secondary mb-2"
                        disabled={product.quantity <= 1}
                        onClick={() =>
                            dispatch(updateQuantity(
                                product.id,
                                product.quantity - 1
                            ))
                        }
                    >
                        -
                    </button>

                    <button
                        className="btn btn-danger"
                        onClick={() =>
                            dispatch(removeFromCart(product.id))
                        }
                    >
                        Remove
                    </button>

                </div>

            ))}

            <h4>Total Products: {totalProducts}</h4>

            <h4>Total Price: {total.toFixed(2)} $</h4>

            <hr />

            <h3>Customer Information</h3>

            <form onSubmit={handleOrder}>

                <input className="form-control mb-2"
                    name="nom" placeholder="Nom" required />

                <input className="form-control mb-2"
                    name="prenom" placeholder="Prénom" required />

                <input className="form-control mb-2"
                    name="adresse" placeholder="Adresse" required />

                <input className="form-control mb-2"
                    name="ville" placeholder="Ville" required />

                <input className="form-control mb-2"
                    name="telephone" placeholder="Téléphone" required />

                <input className="form-control mb-2"
                    name="email" type="email" placeholder="Email" required />

                <button type="submit"className="btn btn-success"disabled={cart.length === 0}>Commander</button>

            </form>

        </div>
    );
}

export default Cart;