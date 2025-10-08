import React, { useContext, useState } from 'react'
import Data from './Data'
import "../components/Home.css"
import ITEMS from './Context'
import { FaHeart, FaRegHeart } from "react-icons/fa";

function Home() {
  let { prolike, setProLike, ADDTOCART, count, setCount, LIKED } = useContext(ITEMS)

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
    <div className='main'>
      {Data.map((item) => (
        <div className='data'>
          <h3>{item.id}</h3>
          <h4>{item.title.slice(0, 25)}</h4>
          <img src={item.image} alt={item.title} height={100} width={100} />
          <p>Price: {item.price}</p>
          <p>Brand: {item.brand}</p>
          <div className='home'>
            <button onClick={() => { Fill(item.id); LIKED(item); ; }} className={`like ${prolike[item.id] ? 'liked' : 'unliked'}`}>
              {prolike[item.id] ? <FaHeart /> : <FaRegHeart />}
            </button>
            {check(item)}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Home



// import React, { useState } from "react";
// import { FaHeart, FaRegHeart } from "react-icons/fa";

// function LikeButton() {
//   const [liked, setLiked] = useState(false);

//   return (
//     <button
//       onClick={() => setLiked(!liked)}
//       style={{
//         background: "none",
//         border: "none",
//         cursor: "pointer",
//         fontSize: "24px",
//         color: liked ? "red" : "black",
//       }}
//     >
//       {liked ? <FaHeart /> : <FaRegHeart />}
//     </button>
//   );
// }

// export default LikeButton;
