import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";

import {addToCart,addToFavorites} from "../redux/actions";

function ProductCard({ product }) {

    const dispatch = useDispatch();

    return (
        <div className="card h-100">

            <img
                src={product.thumbnail}
                className="card-img-top"
                alt={product.title}
            />

            <div className="card-body">

                <h5>{product.title}</h5>

                <p>{product.description.substring(0, 70)}...</p>

                <h5>{product.price} $</h5>

                <Link
                    to={`/product/${product.id}`}
                    className="btn btn-primary w-100 mb-2"
                >
                    Details
                </Link>

                <div className="d-flex gap-2">

                    <button
                        className="btn btn-success flex-fill"
                        onClick={() => dispatch(addToCart(product))}
                    >
                        Add to Cart 🛒
                    </button>

                    <button
                        className="btn btn-danger flex-fill"
                        onClick={() => dispatch(addToFavorites(product))}
                    >
                        ❤️ Favorite
                    </button>

                </div>

            </div>
        </div>
    );
}

export default ProductCard;