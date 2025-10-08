import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ITEMS from "./Context";

function PaymentSuccess() {
  let { demos, count, setDemos, setCount } = useContext(ITEMS);

  let totalprice = demos
    .reduce((tot, item) => tot + item.price * (count[item.id] || 1), 0)
    .toFixed(2);

  let [orderTotal] = useState(totalprice);

  useEffect(() => {
    setDemos([]);  
    setCount({});
  }, [setDemos, setCount]);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Payment Successful ✅</h2>
      <h2>₹{orderTotal}</h2> 
      <p>Order Placed....!!</p>
      <Link to="/" style={{ display: "inline-block", marginTop: "20px" }}>
        Back to Home
      </Link>
    </div>
  );
}

export default PaymentSuccess;

