import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import ITEMS from './Context'
import logo1 from "../assets/Logo1.png"
import { FaHeart, FaSearch } from "react-icons/fa";

function Navbar() {

  let {demos, count, like} = useContext(ITEMS)
  let [ShowSearch, setShowSearch] = useState(false)

  let totalqty = demos.reduce((tot,item)=>{
    return tot + (count[item.id] || 1);
  },0)

   let totallike = like.reduce((tot,item)=>{
    return tot + (count[item] || 1);
  },0)

    let totalprice = demos.reduce((tot,item)=>tot + item.price *(count[item.id ] || 1 ),0).toFixed(2)

  return (
    <div className='navbar'>
      {!ShowSearch ? (
        <>
        <FaSearch className='nav-search' onClick={()=>setShowSearch(true)}/>
      <img src={logo1} height={80} width={80} />
      <Link to="/">Home</Link>
      <Link to="about">About</Link>
      <Link to="cart">Cart
      <sup>{totalqty}</sup>
      </Link>
      <h3>Total : {totalprice}</h3>
      <Link to='like'><button className='nav-like'><FaHeart/><sup>{totallike}</sup></button></Link>
      </>
      ):(
      <input type="search" className='search' autoFocus onBlur={()=>setShowSearch(false)} />
      )}
    </div>
  )
}

export default Navbar
