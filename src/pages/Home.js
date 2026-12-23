import React from "react";
import Slider from "../components/Slider";
import { Link } from "react-router-dom";

function Home() {

    return (
        <div className="container mt-4">

            <Slider />

            <div className="text-center mt-5">

                <h2>Welcome to MyStore</h2>

                <p>
                    Discover our best products.
                    Enjoy shopping with us!
                </p>

                <Link to="/shop" className="btn btn-primary">
                    Visit Shop
                </Link>

            </div>

        </div>
    );
}

export default Home;