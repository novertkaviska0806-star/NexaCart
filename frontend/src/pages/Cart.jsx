import './Cart.css'
import { Link } from "react-router-dom";
function Cart({cart =[], onBackClick,onRemove,onDecrease,onIncrease}){

    const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
)

const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
)
    return(
        <section className="cart-page">
            

        <h1>Shopping Cart🛒</h1>
        <Link to="/products" className="continue-shopping">Continue Shopping</Link>
        {cart.length ===0 ? (<p>Your Cart is Empty!</p>):(
            cart.map((item)=>(

                <div className="cart-list"key={item.id}>
                    <img src={item.image} alt="" />
                    <h2>{item.name}</h2>
                    <p>Price: Rs. {item.price.toLocaleString()}</p>
                    <div className='quatity-controls'>
                        <button onClick={()=>onDecrease(item.id)}>-</button> {''}
                        <span>{item.quantity}</span> {""}
                        <button onClick={()=>onIncrease(item.id)}>+</button>

                    </div>
                    <button onClick={()=>onRemove(item.id)}>Remove 🗑</button>
                    

                </div>
                
            ))
        )}
        {cart.length>0 &&(
        <div className='cart-summary'>
                <h1>Order Summary</h1>
                <p>Total Items:{totalItems}</p>
               <h3>Total Amounts: Rs. {totalAmount.toLocaleString()}</h3> 
         </div>  

         
         )}                  
        </section>


    )
}
export default Cart;