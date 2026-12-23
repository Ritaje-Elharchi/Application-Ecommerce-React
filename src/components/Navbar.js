import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand" to="/">
          MyStore
        </Link>

        <div className="navbar-nav ms-auto">

          <Link className="nav-link" to="/">
            Home
          </Link>

          <Link className="nav-link" to="/shop">
            Shop
          </Link>

          <Link className="nav-link" to="/favorites">
            Favorites ❤️
          </Link>

          <Link className="nav-link" to="/cart">
            Cart 🛒
          </Link>

          <Link className="nav-link" to="/orders">
            Orders
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;