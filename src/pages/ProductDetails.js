import React from "react";

import { useParams } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import { addToCart } from "../redux/actions";

function ProductDetails() {

    const { id } = useParams();

    const dispatch = useDispatch();

    const product = useSelector(state =>
        state.products.find(p => p.id === Number(id))
    );

    if (!product) {
        return <h3 className="text-center mt-5">Product not found</h3>;
    }

    return (

        <div className="container mt-5">

            <div className="row">

                <div className="col-md-5">

                    <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="img-fluid"
                    />

                </div>

                <div className="col-md-7">

                    <h2>{product.title}</h2>

                    <p>{product.description}</p>

                    <h4>Price: {product.price} $</h4>

                    <p>Stock: {product.stock}</p>

                    <p>Category: {product.category}</p>

                    <p>Brand: {product.brand}</p>

                    <p>SKU: {product.sku}</p>

                    <p>Tags: {product.tags?.join(", ")}</p>

                    <h5>Comments / Reviews</h5>

                    {product.reviews?.map((review, index) => (
                        <p key={index}>
                            {review.reviewerName}: {review.comment}
                        </p>
                    ))}

                    <button
                        className="btn btn-primary"
                        onClick={() => dispatch(addToCart(product))}
                    >
                        Add to Cart
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ProductDetails;