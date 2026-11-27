

import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import About from "./pages/About";

import "./App.css";
import Contact from "./pages/Contact";
import Login from "./pages/Login";

function App() {

    const [cart, setCart] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);

    // Add to Cart
    const addToCart = (product) => {
        setCart((currentCart) => {

            const existingProduct = currentCart.find(
                (item) => item.id === product.id
            );

            if (existingProduct) {
                return currentCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...currentCart, { ...product, quantity: 1 }];
        });
    };

    // Increase Quantity
    const increaseQuantity = (id) => {
        setCart((currentCart) =>
            currentCart.map((item) =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    // Decrease Quantity
    const decreaseQuantity = (id) => {
        setCart((currentCart) =>
            currentCart.map((item) =>
                item.id === id
                    ? { ...item, quantity: Math.max(1, item.quantity - 1) }
                    : item
            )
        );
    };

    // Remove Product
    const removeFromCart = (id) => {
        setCart((currentCart) =>
            currentCart.filter((item) => item.id !== id)
        );
    };

    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                {/* Home Page */}
                <Route
                    path="/"
                    element={
                        <>
                            <Home />

                            <Categories />

                            <Products
                                cart={cart}
                                onAddToCart={addToCart}
                                onViewProduct={setSelectedProduct}
                            />
                        </>
                    }
                />


              
                

                {/* Products Page */}
                <Route
                    path="/products"
                    element={
                        <Products
                            cart={cart}
                            onAddToCart={addToCart}
                            onViewProduct={setSelectedProduct}
                        />
                    }
                />

                <Route
                    path="/about"
                    element={<About />}
                />
                 <Route path="/contact"element={<Contact/>}/>


                {/* Cart Page */}
                <Route
                    path="/cart"
                    element={
                        <Cart
                            cart={cart}
                            onIncrease={increaseQuantity}
                            onDecrease={decreaseQuantity}
                            onRemove={removeFromCart}
                        />
                    }
                />

                {/* Product Details Page */}
                <Route
                    path="/product/:id"
                    element={
                        selectedProduct ? (
                            <ProductDetails
                                product={selectedProduct}
                                onAddToCart={addToCart}
                            />
                        ) : (
                            <Products
                                cart={cart}
                                onAddToCart={addToCart}
                                onViewProduct={setSelectedProduct}
                            />
                        )
                    }
                />
                <Route path="/login" element={<Login/>}/>
                

            </Routes>

        </BrowserRouter>
    );
}

export default App;
