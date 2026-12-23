import React from "react";

import { useSelector, useDispatch } from "react-redux";

import { removeFromFavorites } from "../redux/actions";

function Favorites() {

    const favorites = useSelector(state => state.favorites);

    const dispatch = useDispatch();

    return (

        <div className="container mt-5">

            <h2>My Favorites ❤️</h2>

            {favorites.length === 0 ? (

                <p>No favorite products.</p>

            ) : (

                <div className="row">

                    {favorites.map(product => (

                        <div className="col-md-4 mb-3" key={product.id}>

                            <div className="card p-3">

                                <img
                                    src={product.thumbnail}
                                    alt={product.title}
                                    height="150"
                                    style={{ objectFit: "contain" }}
                                />

                                <h5>{product.title}</h5>

                                <p>{product.price} $</p>

                                <button
                                    className="btn btn-danger"
                                    onClick={() =>
                                        dispatch(removeFromFavorites(product.id))
                                    }
                                >
                                    Remove
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default Favorites;