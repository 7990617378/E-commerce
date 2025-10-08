import React, { useState } from 'react'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Home from './router/Home'
import Navbar from './router/Navbar'
import About from './router/About';
import Cart from './router/Cart';
import ITEMS from './router/Context';
import Buynow from './router/Buynow';
import PaymentSuccess from './router/Payment';
import Like from './router/Like';

function App() {
  let [demos,setDemos] = useState([])
  let [like,SetLike] = useState([])
  let [prolike, setProLike] = useState({})   
  let [count,setCount] = useState({})

  let LIKED=(product)=>{
    let add = like.find((li)=> li.id == product.id)
    if(!add)
    {
    SetLike([...like,product])
    }
    else
    {
      SetLike(like.filter((li) => li.id !== product.id))
    }
  }

  let ADDTOCART =(val)=>{
    let add = demos.find((aa)=>aa.id == val.id)
    if(!add)
    {
      setDemos([...demos,val])
    }
    else
    {
      alert("Product is already in cart...!!!")
    }
  }

  let REMOVELIKE=(d)=>{
    let dtl = like.filter((aa)=> aa.id !== d)
    setProLike(dtl)
  }

  let REMOVECART=(dtl)=>{
    let del = demos.filter((aa)=>aa.id !== dtl)
    setDemos(del)

    setCount((prev)=>{
      let update={...prev}
      delete update[dtl]
      return update
    })
  }

  return (
    <div>
      <ITEMS.Provider value={{demos, setDemos, ADDTOCART, REMOVECART, count, setCount, LIKED,REMOVELIKE, like, SetLike, prolike, setProLike }}>
      <BrowserRouter>
      <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='about' element={<About/>}/>
          <Route path='cart' element={<Cart/>}/>
          <Route path='buynow' element={<Buynow/>}/>
          <Route path='payment' element={<PaymentSuccess/>}/>
          <Route path='like' element={<Like/>}/>
        </Routes>
      </BrowserRouter>
      </ITEMS.Provider>
    </div>
  )
}

export default App
