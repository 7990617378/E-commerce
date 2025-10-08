import React, { useContext } from 'react'
import ITEMS from './Context'
import { FaHeart, FaRegHeart } from "react-icons/fa";


function Like() {

  let { prolike, setProLike, like, count, setCount, LIKED,ADDTOCART } = useContext(ITEMS)

  let Fill = (id) => {
    setProLike((prev) => ({
      ...prev, [id]: !prev[id]
    }))
  }

  let check = (item) => {
    if (!count[item.id]) {
      return (
        <button className='cart-btn' onClick={() => {
          ADDTOCART(item)
          setCount((prev) => ({ ...prev, [item.id]: 1 }))
        }}>ADD TO CART</button>
      )
    }
    else {
      return (
        <div className='btn-div'>
          <button className='incr-decr' onClick={() => INCREMENT(item.id)}>+</button>
          <h3>{count[item.id] || 1}</h3>
          <button className='incr-decr' onClick={() => DECREMENT(item.id)}>-</button>
        </div>
      )
    }
  }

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

  return (
    <div>
      {like.length == 0 ? <h2>No items in like..</h2> : " "}
      <div className='main'>
        {like.map((item) => (
          <div className='data'>
            <h3>{item.id}</h3>
            <h4>{item.title.slice(0, 25)}</h4>
            <img src={item.image} alt={item.title} height={100} width={100} />
            <p>Price: {item.price}</p>
            <h4>Total Price ₹ {item.price * (count[item.id] || 1)}</h4>
            <p>Brand: {item.brand}</p>
            <p>Model: {item.model}</p>
            
            <div className='home'>
              <button onClick={() => { Fill(item.id); LIKED(item); }} className={`like ${prolike[item.id] ? 'liked' : 'unliked'}`}>
                {prolike[item.id] ? <FaHeart /> : <FaRegHeart />}
              </button>
              {check(item)}
            </div>
          </div>
        ))}

      </div>
    </div>
  )
}

export default Like
