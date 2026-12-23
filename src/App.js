import React from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Footer from "./components/Footer";

import Home from "./pages/Home";

import Shop from "./pages/Shop";

import ProductDetails from "./pages/ProductDetails";

import Favorites from "./pages/Favorites";

import Cart from "./pages/Cart";

import Orders from "./pages/Orders";

import OrderDetails from "./pages/OrderDetails";

function App() {

    return (

        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/shop" element={<Shop />} />

                <Route path="/product/:id" element={<ProductDetails />} />

                <Route path="/favorites" element={<Favorites />} />

                <Route path="/cart" element={<Cart />} />

                <Route path="/orders" element={<Orders />} />

                <Route path="/order/:id" element={<OrderDetails />} />

            </Routes>

            <Footer />

        </BrowserRouter>
    );
}

export default App;