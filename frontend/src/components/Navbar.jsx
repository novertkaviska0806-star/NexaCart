
import './Navbar.css'
import { Link } from "react-router-dom";

function Navbar({ onCartClick }) {
    return (
        <nav className="navbar">

            <div className="nav-head">
                <h1>NexaCart</h1>
            </div>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                 <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/login">Login</Link>
            </div>

            <div className="nav-button">
                <button>Login</button>
                <Link to="/cart">Cart🛒</Link>
    
            </div>

        </nav>
    )
}

export default Navbar;
