import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import ProductCard from "../components/ProductCard";
import { fetchProducts } from "../redux/thunk";

function Shop() {

    const dispatch = useDispatch();

    const products = useSelector(state => state.products);

    const [category, setCategory] = useState("all");
    const [sort, setSort] = useState("");

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    // Filter par category
    let result = products;

    if (category !== "all") {
        result = result.filter(p => p.category === category);
    }

    // Sort par prix
    if (sort === "asc") {
        result = [...result].sort((a, b) => a.price - b.price);
    }

    if (sort === "desc") {
        result = [...result].sort((a, b) => b.price - a.price);
    }

    return (

        <div className="container mt-4">

            <h2 className="text-center mb-4">
                Our Products
            </h2>

            {/* Category */}

            <select
                className="form-select mb-3"
                onChange={(e) => setCategory(e.target.value)}
            >

                <option value="all">All Categories</option>

                {[...new Set(products.map(p => p.category))].map(c => (
                    <option key={c} value={c}>{c}</option>
                ))}

            </select>

            {/* Sort */}

            <select
                className="form-select mb-4"
                onChange={(e) => setSort(e.target.value)}
            >

                <option value="">Default</option>

                <option value="asc">Price: Low to High</option>

                <option value="desc">Price: High to Low</option>

            </select>

            {/* Products */}

            <div className="row">

                {result.map(product => (

                    <div className="col-md-4 mb-4" key={product.id}>

                        <ProductCard product={product} />

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Shop;