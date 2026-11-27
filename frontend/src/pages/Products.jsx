
import { useState ,useEffect} from 'react';
import { Link } from "react-router-dom";
import './Products.css'

function Products({cart,onAddToCart,onViewProduct}){
    const [search,setSearch] = useState('');
    const [category,setCategory] = useState('All')
    const [products, setProducts] = useState([]);
    
    useEffect(() => {
    fetch("http://localhost:5000/api/products")
        .then((response) => response.json())
        .then((data) => {
        const formattedProducts = data.map((product) => ({
        ...product,
        id: product._id
    }))

    setProducts(formattedProducts);
})
        .catch((error) => {
            console.log("Error fetching products:", error);
        });
}, []);

    
        

    

   

    const filterProducts = products.filter((product)=>{
        const matchSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase())

        const matchCategory = category ==='All' ||product.category ===category;
        return matchSearch && matchCategory
    })

    const totalItems =cart.reduce((total,item)=>total +item.quantity,0)

    return(
        <section className="products">

            <h1>Featured Products</h1>
            <h2 className='cart-count'>Cart Items 🛒:{totalItems}</h2>

            <p>Discover Our Latest Fashion Collection</p>
            <div className='product-filter'>

                 <select value={category} onChange={(e)=>setCategory(e.target.value)}>
                    <option value="All"> All Categories</option> 
                    <option value="Women's Fashion">Women's Fashion</option>  
                    <option value="Men's Fashion">Men's Fashion</option>
                    <option value="Shoes">Shoes</option>
                    <option value="Accessories">Accessories</option>
                </select>

                <input  type="text"
                placeholder='Search Product'
                value={search} 
                onChange={(e)=>setSearch(e.target.value)}/>

                </div>

            <div className="products-container">

                {filterProducts.map((product) => (

                    <div className="product-card" key={product.id}>

                        <img
                            src={product.image}
                            alt={product.name}
                        />

                        <div className="product-info">

                            <h3>{product.name}</h3>
                        

                            <p>{product.category}</p>

                            <h4>
                                Rs. {product.price.toLocaleString()}
                            </h4>

                            <p>⭐ {product.rating}/5</p>

                            <Link to={`/product/${product.id}`}onClick={() => onViewProduct(product)}>View Details</Link>
    
    


                            <button onClick={()=>onAddToCart(product)}>Add to Cart</button>

                        </div>

                    </div>

                ))}

            </div>

        </section>
        
     

    )
}

export default Products;