

import './ProductDetails.css';
import { Link } from "react-router-dom";

function ProductDetails({ product, onAddToCart }) {

    if (!product) {
        return <h2>Product Not Found!</h2>;
    }

    return (
        <section className="product-details">

            <Link to="/products" className="back-products-btn">
                ← Back to Products
            </Link>

            <div className="details-container">

                <img src={product.image} alt={product.name} />

                <div className="details-info">

                    <h1>{product.name}</h1>

                    <p>{product.category}</p>

                    <h2>
                        Rs. {product.price.toLocaleString()}
                    </h2>

                    <p>{product.description}</p>

                    <p>⭐ Rating: {product.rating}/5</p>

                    <button onClick={() => onAddToCart(product)}>
                        Add to Cart 🛒
                    </button>

                </div>

            </div>

        </section>
    );
}

export default ProductDetails;
