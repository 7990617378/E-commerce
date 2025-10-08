import React, { useContext } from 'react'
import ITEMS from './Context'
import { Link } from 'react-router-dom'

function Cart() {
    let { demos, REMOVECART, count, setCount } = useContext(ITEMS)

    let INCREMENT = (id) => {
        setCount((prev) => ({
            ...prev, [id]: (prev[id] || 1) + 1,
        }))
    }

    let DECREMENT = (id) => {
        setCount((prev) => ({
            ...prev, [id]: (prev[id] || 1) - 1,
        }))
    }
    
    return (<>
            {demos.length == 0 ? <h1>Your cart is empty...</h1> : <Link to='/buynow'><button className='buynow'>BUY NOW</button></Link>}
        <div className='main'>
            
            {demos.map((item) => (
                <div className='data'>
                    <h3>{item.id}</h3>
                    <h4>{item.title.slice(0, 25)}</h4>
                    <img src={item.image} alt={item.title} height={100} width={100} />
                    <p>Price: {item.price}</p>
                    <h4>Total Price ₹ {item.price * (count[item.id] || 1)}</h4>
                    <p>Brand: {item.brand}</p>
                    <p>Model: {item.model}</p>
                    <div className='btn-div'>
                        <button className='incr-decr' onClick={() => INCREMENT(item.id)}>+</button>
                        <h3>{count[item.id] || 1}</h3>
                        <button className='incr-decr' onClick={() => DECREMENT(item.id)}>-</button>
                    </div>
                    <button className='cart-btn' onClick={() => REMOVECART(item.id)}>REMOVE FROM CART</button>
                </div>
            ))} 
        </div>
        </>
    )
}

export default Cart
